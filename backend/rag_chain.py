"""Answer a question in two Gemini calls:

1. Gemini picks a tool (search the CV, or fetch the whole work history), and we run it.
2. Gemini answers from what the tool returned, streamed back piece by piece.

Try it from the backend folder:  .venv/bin/python rag_chain.py "Where did Chris work?"
"""

import sys

import chromadb
from google import genai
from google.genai import types

import config

SYSTEM_INSTRUCTION = """You are an assistant that answers questions about Chris Hsiao, \
a job candidate, for recruiters and interviewers.
Use your tools to look up information about Chris, then answer ONLY from what they return.
If that information does not contain the answer, say you don't have that information \
and suggest contacting Chris by email. Never invent facts.
Answer in the language of the question, but keep proper names exactly as written in the \
information, e.g. company, school and product names. Never translate or guess a name in \
another language.
Keep answers concise and friendly, and refer to Chris in the third person."""

_client = None
_collection = None


def _get_client():
    global _client
    if _client is None:
        _client = genai.Client(api_key=config.GEMINI_API_KEY)
    return _client


def _get_collection():
    global _collection
    if _collection is None:
        db = chromadb.PersistentClient(path=str(config.CHROMA_DIR))
        _collection = db.get_collection(config.COLLECTION_NAME)
    return _collection


def retrieve(question, top_k=config.TOP_K):
    """Return the `top_k` chunks whose meaning is closest to the question."""
    response = _get_client().models.embed_content(
        model=config.EMBEDDING_MODEL,
        contents=question,
        config=types.EmbedContentConfig(task_type="RETRIEVAL_QUERY"),
    )
    result = _get_collection().query(
        query_embeddings=[response.embeddings[0].values], n_results=top_k
    )
    return result["documents"][0]


# --- Tools Gemini can choose from -------------------------------------------
# Gemini reads each tool's name and description and decides which to call.
# The code below runs the tool it picks and sends the result back.

WORK_SECTION = "Work Experience"  # matches the "## Work Experience" heading in the CV


def search_cv(query):
    """Similarity search: the TOP_K chunks closest in meaning to `query`."""
    return retrieve(query)


def get_all_work_experience():
    """Every chunk under "## Work Experience", in the CV's order (newest job first)."""
    result = _get_collection().get(where={"section": WORK_SECTION})
    pairs = sorted(zip(result["metadatas"], result["documents"]), key=lambda p: p[0]["position"])
    return [document for _, document in pairs]


TOOL_FUNCTIONS = {
    "search_cv": search_cv,
    "get_all_work_experience": get_all_work_experience,
}

TOOLS = types.Tool(
    function_declarations=[
        types.FunctionDeclaration(
            name="search_cv",
            description=(
                "Search Chris's CV and return the few sections most relevant to a query. "
                "Use this for specific questions, e.g. about his skills, education, "
                "visa, a particular job, his portfolio websites or this chatbot project."
            ),
            parameters_json_schema={
                "type": "object",
                "properties": {
                    "query": {
                        "type": "string",
                        "description": "What to look for, written as a short search phrase in English.",
                    }
                },
                "required": ["query"],
            },
        ),
        types.FunctionDeclaration(
            name="get_all_work_experience",
            description=(
                "Return every job in Chris's work history, newest first. Use this when "
                "the answer needs his complete work history, e.g. listing all the "
                "companies he has worked for or summarising his whole career."
            ),
            parameters_json_schema={"type": "object", "properties": {}},
        ),
    ]
)


def run_tools(question):
    """Call 1: let Gemini pick tools, run them, and return the conversation so far."""
    user_turn = types.Content(role="user", parts=[types.Part.from_text(text=question)])
    response = _get_client().models.generate_content(
        model=config.CHAT_MODEL,
        contents=[user_turn],
        config=types.GenerateContentConfig(
            system_instruction=SYSTEM_INSTRUCTION,
            tools=[TOOLS],
            # ANY = Gemini must call at least one tool, so it never answers from memory.
            tool_config=types.ToolConfig(
                function_calling_config=types.FunctionCallingConfig(mode="ANY")
            ),
        ),
    )

    calls = response.function_calls or []
    results = []
    for call in calls:
        tool = TOOL_FUNCTIONS.get(call.name)
        if tool is None:
            result = {"error": f"Unknown tool: {call.name}"}
        else:
            result = {"sections": tool(**(call.args or {}))}
        print(f"Tool call: {call.name}({call.args or {}}) -> {len(result.get('sections', []))} sections")
        results.append(types.Part.from_function_response(name=call.name, response=result))

    if not calls:  # Should not happen with mode ANY, but never answer without material.
        print("Tool call: none returned; falling back to search_cv")
        return [
            types.Content(role="user", parts=[types.Part.from_text(text=(
                "Reference material:\n\n" + "\n\n---\n\n".join(search_cv(question))
                + f"\n\nQuestion: {question}"
            ))])
        ]

    # Send Gemini's own reply back unchanged: Gemini 3 models attach a "thought
    # signature" to it and reject the next call if it is missing.
    return [
        user_turn,
        response.candidates[0].content,
        types.Content(role="user", parts=results),  # tool results go back as "user"
    ]


def stream_answer(question):
    """Yield the answer piece by piece (this is what gives the typing effect)."""
    conversation = run_tools(question)
    # Call 2: answer from the tool results. NONE = no more tool calls, so each
    # question costs at most two Gemini calls.
    stream = _get_client().models.generate_content_stream(
        model=config.CHAT_MODEL,
        contents=conversation,
        config=types.GenerateContentConfig(
            system_instruction=SYSTEM_INSTRUCTION,
            tools=[TOOLS],
            tool_config=types.ToolConfig(
                function_calling_config=types.FunctionCallingConfig(mode="NONE")
            ),
        ),
    )
    for piece in stream:
        if piece.text:
            yield piece.text


def main():
    if not config.GEMINI_API_KEY or config.GEMINI_API_KEY == "your_api_key_here":
        raise SystemExit("GEMINI_API_KEY is missing. Put your key in the .env file.")
    if len(sys.argv) < 2:
        raise SystemExit('Usage: python rag_chain.py "your question"')

    question = " ".join(sys.argv[1:])
    for text in stream_answer(question):
        print(text, end="", flush=True)
    print()


if __name__ == "__main__":
    main()
