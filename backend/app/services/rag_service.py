from sentence_transformers import SentenceTransformer
import faiss
import numpy as np
from app.utils.extractor import extract_text
import os


model = SentenceTransformer('all-MiniLM-L6-v2')

dimension = 384
index = faiss.IndexFlatL2(dimension)


documents = []
doc_sources = []

UPLOAD_FOLDER = "app/uploads"



def chunk_text(text, size=300):
    return [text[i:i+size] for i in range(0, len(text), size)]



def index_document(file_path):
    global documents, index, doc_sources

    try:
        text = extract_text(file_path)

        if not text or not text.strip():
            print(f"⚠️ No text extracted from {file_path}")
            return

        chunks = chunk_text(text)

        
        embeddings = model.encode(chunks)

        for i, chunk in enumerate(chunks):
            emb = embeddings[i]

            index.add(np.array([emb]).astype("float32"))

            documents.append(chunk)
            doc_sources.append(os.path.basename(file_path))

        print(f"✅ Indexed: {file_path} ({len(chunks)} chunks)")

    except Exception as e:
        print(f"❌ Indexing failed for {file_path}: {e}")



def index_all_documents():
    global documents, index, doc_sources

    print("🔄 Rebuilding index from all files...")

    index = faiss.IndexFlatL2(dimension)
    documents = []
    doc_sources = []

    if not os.path.exists(UPLOAD_FOLDER):
        print("⚠️ Upload folder missing")
        return

    files = os.listdir(UPLOAD_FOLDER)

    for file in files:
        file_path = os.path.join(UPLOAD_FOLDER, file)
        index_document(file_path)

    print(f"✅ Total indexed files: {len(files)}")



def search_documents(query):
    global documents

    if len(documents) == 0:
        return ["⚠️ No documents indexed yet"]

    try:
        q_emb = model.encode(query)

        D, I = index.search(
            np.array([q_emb]).astype("float32"),
            k=min(5, len(documents))
        )

        results = []

        for idx in I[0]:
            if idx < len(documents):
                results.append({
                    "text": documents[idx],
                    "source": doc_sources[idx]
                })

        return results

    except Exception as e:
        print("❌ Search Error:", e)
        return ["⚠️ Search failed"]



def remove_document(filename):
    """
    Instead of partial delete (complex in FAISS),
    we rebuild index from remaining files
    """

    try:
        file_path = os.path.join(UPLOAD_FOLDER, filename)

        if os.path.exists(file_path):
            os.remove(file_path)
            print(f"🗑 Deleted file: {filename}")

        
        index_all_documents()

    except Exception as e:
        print("❌ Delete Error:", e)