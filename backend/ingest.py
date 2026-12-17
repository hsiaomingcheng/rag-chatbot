"""Read the knowledge base, split it into chunks, embed them, store them in ChromaDB.

Run from the backend folder:  .venv/bin/python ingest.py
"""

import hashlib
import re

import chromadb
from google import genai
from google.genai import types

import config

EMBED_BATCH_SIZE = 50
# Bump this when the way chunks are built or stored changes, so the database is
# rebuilt even though the knowledge base text itself did not change.
INGEST_VERSION = 3


def load_text(path):
    text = path.read_text(encoding="utf-8")
    # Drop HTML comments (e.g. the TODO notes) so they never reach the chatbot.
    return re.sub(r"<!--.*?-->", "", text, flags=re.DOTALL)


def split_into_sections(text):
    """Split markdown at headings. Returns a list of (section, heading, body).

    `section` is the top-level (##) heading a piece belongs to, e.g. every job
    under "## Work Experience" gets section "Work Experience". Tools use it to
    fetch a whole section at once.
    """
    sections = []
    section = ""
    heading = ""
    lines = []

    def flush():
        body = "\n".join(lines).strip()
        if body:
            sections.append((section, heading, body))

    for line in text.splitlines():
        match = re.match(r"(#{1,3}) ", line)
        if match:
            flush()
            heading = line.lstrip("# ").strip()
            if len(match.group(1)) <= 2:  # "#" or "##" starts a new section
                section = heading
            lines = []
        else:
            lines.append(line)
    flush()
    return sections


def split_long_text(text, size, overlap):
    """Cut text longer than `size` into pieces, only at natural boundaries.

    Pieces are built from whole lines (each bullet or paragraph is one line),
    so a cut never lands in the middle of a sentence or a word. The last line
    of a piece is repeated at the start of the next one, so text near a cut
    keeps its context.
    """
    if len(text) <= size:
        return [text]

    pieces = []
    current = []
    for unit in _split_into_units(text, size, overlap):
        if current and len("\n".join(current + [unit])) > size:
            pieces.append("\n".join(current))
            last = current[-1]
            # Repeat the previous line only if it still leaves room for this one.
            current = [last] if len(last) + 1 + len(unit) <= size else []
        current.append(unit)
    if current:
        pieces.append("\n".join(current))
    return pieces


def _split_into_units(text, size, overlap):
    """Lines first. A line longer than `size` is split into sentences, and a
    sentence longer than `size` is cut by characters as a last resort."""
    units = []
    for line in text.splitlines():
        line = line.strip()
        if not line:
            continue
        if len(line) <= size:
            units.append(line)
            continue
        for sentence in re.split(r"(?<=[.!?])\s+", line):
            if len(sentence) <= size:
                units.append(sentence)
            else:
                step = size - overlap
                units.extend(sentence[i : i + size] for i in range(0, len(sentence) - overlap, step))
    return units


def build_chunks(text):
    """Returns a list of {"text", "section"}.

    Every chunk starts with its own heading, so it still makes sense on its own.
    """
    chunks = []
    for section, heading, body in split_into_sections(text):
        for piece in split_long_text(body, config.CHUNK_SIZE, config.CHUNK_OVERLAP):
            chunk_text = f"{heading}\n{piece}" if heading else piece
            chunks.append({"text": chunk_text, "section": section})
    return chunks


def embed_documents(client, chunks):
    vectors = []
    for i in range(0, len(chunks), EMBED_BATCH_SIZE):
        batch = chunks[i : i + EMBED_BATCH_SIZE]
        response = client.models.embed_content(
            model=config.EMBEDDING_MODEL,
            contents=batch,
            config=types.EmbedContentConfig(task_type="RETRIEVAL_DOCUMENT"),
        )
        vectors.extend(e.values for e in response.embeddings)
    return vectors


def fingerprint(text):
    """A short code that changes whenever anything that shapes the chunks changes:
    the knowledge base text, the chunk settings, or INGEST_VERSION."""
    settings = f"{INGEST_VERSION}|{config.CHUNK_SIZE}|{config.CHUNK_OVERLAP}"
    return hashlib.sha256(f"{settings}\n{text}".encode("utf-8")).hexdigest()


def has_api_key():
    return bool(config.GEMINI_API_KEY) and config.GEMINI_API_KEY != "your_api_key_here"


def build_database(text):
    """Embed the knowledge base and store it in ChromaDB, replacing any old copy."""
    chunks = build_chunks(text)
    print(f"Split the knowledge base into {len(chunks)} chunks.")

    client = genai.Client(api_key=config.GEMINI_API_KEY)
    vectors = embed_documents(client, [c["text"] for c in chunks])

    db = chromadb.PersistentClient(path=str(config.CHROMA_DIR))
    # Start fresh each time so re-running never creates duplicates.
    try:
        db.delete_collection(config.COLLECTION_NAME)
    except Exception:
        pass
    collection = db.create_collection(
        config.COLLECTION_NAME,
        # The fingerprint lets ensure_database() tell if the stored copy is current.
        metadata={"hnsw:space": "cosine", "source_hash": fingerprint(text)},
    )
    collection.add(
        ids=[f"chunk-{i}" for i in range(len(chunks))],
        documents=[c["text"] for c in chunks],
        embeddings=vectors,
        # "position" keeps the CV's order, so a whole section can be returned in order.
        metadatas=[{"section": c["section"], "position": i} for i, c in enumerate(chunks)],
    )
    print(f"Stored {collection.count()} chunks in {config.CHROMA_DIR}")


def ensure_database():
    """Build the database only if it is missing or out of date. Returns True if rebuilt.

    Free hosting wipes the disk on restart, so the server calls this on startup.
    """
    text = load_text(config.KNOWLEDGE_BASE_PATH)
    db = chromadb.PersistentClient(path=str(config.CHROMA_DIR))
    try:
        collection = db.get_collection(config.COLLECTION_NAME)
        up_to_date = (
            collection.count() > 0
            and (collection.metadata or {}).get("source_hash") == fingerprint(text)
        )
    except Exception:
        up_to_date = False

    if up_to_date:
        print("Knowledge base is up to date; skipping ingest.")
        return False

    build_database(text)
    return True


def main():
    if not has_api_key():
        raise SystemExit("GEMINI_API_KEY is missing. Put your key in the .env file.")
    build_database(load_text(config.KNOWLEDGE_BASE_PATH))


if __name__ == "__main__":
    main()
