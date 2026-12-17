# Chat with Chris's CV: a RAG chatbot

An end-to-end Retrieval-Augmented Generation (RAG) app. Recruiters can ask questions about my background and get answers grounded in my CV, streamed back in real time.

**Live demo:** https://rag-chatbot-psi-liart.vercel.app/

> The backend runs on a free hosting tier that sleeps when idle. If it is asleep, the first load takes up to about a minute; the page shows a "Waking up the server…" banner and unlocks automatically once it is ready.

## Why I built this

I wanted a portfolio piece that is more than a static page: something a recruiter can interact with, and that shows I can design, build, and deploy a full-stack AI application, not only call an LLM API. I'm a frontend developer moving into full-stack work, so I built both sides myself: the Python API, the retrieval pipeline, the React UI, and the deployment.

## How it works

```mermaid
flowchart LR
    U[Visitor] --> F[React frontend<br/>Vercel]
    F -- "POST /api/chat/stream (SSE)" --> B[FastAPI backend<br/>Render]
    B -- "1. question + tool list" --> L[Gemini LLM]
    L -- "2. which tool to call" --> B
    B -- "3a. search_cv: embed query" --> E[Gemini embeddings]
    B -- "3a. top-5 similar chunks<br/>3b. get_all_work_experience:<br/>every chunk tagged as work" --> C[(ChromaDB)]
    B -- "4. tool results" --> L
    L -- "streamed answer" --> B
    B -- "streamed answer" --> F
    K[data/candidate_profile.md] -- "on startup: chunk, tag, embed, store" --> C
```

1. **Ingest (on server startup).** The knowledge base (`data/candidate_profile.md`) is split into chunks by section heading. Each chunk is tagged with the top-level section it belongs to (for example, every job is tagged `Work Experience`), embedded with `gemini-embedding-001`, and stored in ChromaDB.
2. **Choose a tool.** The question is sent to `gemini-3.5-flash-lite` together with two tools, and Gemini must pick at least one:
   - `search_cv(query)`: embeds a search phrase and returns the 5 most similar chunks. Used for specific questions ("Does Chris know React?").
   - `get_all_work_experience()`: returns every chunk tagged `Work Experience`, in CV order. Used when the answer needs the complete work history ("Which companies has Chris worked for?").
   
   It can call both for mixed questions ("Summarise his career and his skills").
3. **Generate.** The backend runs the chosen tools and sends their results back to Gemini, which answers only from that material. The answer streams back to the browser as Server-Sent Events.

## Tech stack

| Layer | Choice |
|---|---|
| Frontend | React 19, Vite, Tailwind CSS, react-markdown |
| Backend | Python, FastAPI, Uvicorn |
| Vector store | ChromaDB (embedded, file-based) |
| AI | Google Gemini API (embeddings + chat) |
| Hosting | Vercel (frontend), Render (backend), both on free tiers |

## Design decisions

### Why ChromaDB (embedded) instead of a hosted vector database

My knowledge base is a single CV, under twenty chunks. A hosted vector database would add cost, an account, and a network hop for no benefit at this size. ChromaDB runs inside the backend process and needs no external service.

The trade-off: the free hosting tier has an ephemeral disk, so the database disappears on every restart. Because the corpus is tiny, rebuilding it costs one batch of embedding requests, so I made rebuilding automatic instead of paying for persistent storage. On startup the server fingerprints (SHA-256) the knowledge base file together with the chunking settings and compares it with a fingerprint stored in the collection. If the database is missing, or the CV or the chunking settings have changed, it rebuilds; otherwise it skips the work. For a much larger corpus I would move to a persistent store.

### Why tool calling instead of a fixed top-K

The first version always retrieved the 5 chunks most similar to the question. That works for specific questions, but not for "list everything" questions: with five jobs in my CV, "Which companies has he worked for?" only worked if all five job chunks happened to win the five slots, and a sixth job would guarantee that one is missed. Raising K is not a fix either, because every other question would then carry more irrelevant text.

I considered four options:

- **An overview chunk** listing every job. No code, but the same facts live in two places.
- **Semantic routing:** compare the question's embedding with example "list" questions. No extra API call, but it needs example sentences and a tuned similarity threshold.
- **An LLM classifier** that labels the question first, then the code picks the retrieval path.
- **Tool calling:** give Gemini a search tool and a "whole work history" tool, and let it choose.

I chose tool calling. Gemini decides from plain-language tool descriptions, handles any phrasing or language, and can combine tools for mixed questions. It also gives me a base to build more agent-like behaviour later.

The trade-offs and safeguards:

- **One extra Gemini call per question** (3 calls for a search question, 2 for a work-history question), adding about a second before the answer starts when the API is not busy.
- **Gemini must call a tool** (`mode="ANY"`), so it never answers about me from its own memory.
- **Only one round of tool calls** (the answering call uses `mode="NONE"`), so a question can never loop and burn the free quota.
- **Proper names stay as written.** Asked in Chinese, the model once translated a company name into a Chinese name that is not in my CV, so the prompt tells it to keep company, school and product names exactly as written.

### Handling cold starts on free hosting

Render's free tier spins the service down after 15 minutes without traffic, and waking it takes around a minute (I measured about 50 seconds). Rather than let the page look broken, the frontend:

- pings `/api/health` when the page opens and shows a "Waking up the server…" banner if there is no quick answer,
- keeps checking every few seconds for about 90 seconds, locks the input while waiting, and unlocks it as soon as the server responds,
- if the server is still down after that, shows a clear error, then checks every 15 seconds for up to 10 minutes (paused while the tab is in the background) and clears the error as soon as the server comes back. Checking stops once the server answers, so an open tab never keeps the free-tier server awake,
- shows friendly messages for rate limits and interrupted answers.

On the backend, transient Google errors (429 and 503) are retried automatically before an error is shown.

### Security and cost safeguards

This is a public site backed by a free API quota, so I treated abuse as a real concern:

- **No upload feature.** The first version of my plan included file upload. I removed it: anyone could have injected false statements about me into the knowledge base, which the chatbot would then repeat to recruiters. The knowledge base can only be changed by committing to the repository.
- **Secrets stay out of the repo.** The API key lives in environment variables (`.env` locally, the hosting dashboards in production) and is git-ignored. I checked the full git history for keys and secret files before pushing to this public repository.
- **CORS allowlist.** The backend only accepts browser requests from the deployed frontend's origin.
- **Input limits.** Questions are limited to 500 characters, validated on the server.
- **Grounded answers.** The system prompt tells the model to answer only from the retrieved material and to say so when it does not know. I tested this by asking for my phone number, which is deliberately not in the knowledge base: the bot declines and points to my email.

## API

| Method | Path | Description |
|---|---|---|
| `GET` | `/api/health` | Liveness check (also used to wake the server) |
| `POST` | `/api/chat/stream` | Body: `{"question": "..."}`. Responds with Server-Sent Events: `{"text": "..."}` pieces, then `{"done": true}` (or `{"error": "..."}`) |

## Project structure

```
backend/
  main.py            app setup, CORS, startup database build
  config.py          models, paths, limits (one place to change them)
  ingest.py          chunking, embedding, ChromaDB storage
  rag_chain.py       retrieval tools, tool calling, streamed generation
  api/               one file per endpoint group (health, chat)
frontend/
  src/api/           client for the streaming API
  src/components/    chat UI components
  src/hooks/         server wake-up detection
data/
  candidate_profile.md   the knowledge base
render.yaml          Render deployment blueprint
```

## Run it locally

You need Python 3.14 (what I developed and deployed with), Node.js, and a [Gemini API key](https://aistudio.google.com/).

```bash
# 1. Add your key
cp .env.example .env        # then edit .env and set GEMINI_API_KEY

# 2. Backend (http://localhost:8000)
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload

# 3. Frontend (http://localhost:5173), in a second terminal
cd frontend
npm install
npm run dev
```

The first backend start builds the vector database automatically.

## Known limitations and next steps

- **Knowledge base scope.** It contains my CV, live links to websites I built, and an explanation of this project. Coursework and why I am moving into full-stack work are planned additions.
- **Only work history has a "fetch everything" tool.** Other sections are small enough that search finds them whole. If they grow, they can get the same kind of tool.
- **No automated tests yet.** I verified the pipeline, error paths, and deployment manually.
