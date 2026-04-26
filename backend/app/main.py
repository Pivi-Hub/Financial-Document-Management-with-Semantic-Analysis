from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes import documents, rag
from app.services.rag_service import index_all_documents
import os


app = FastAPI(
    title="FastAPI Financial Document Management with Semantic Analysis",
    version="1.0.0"
)


UPLOAD_FOLDER = "app/uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)


app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(documents.router, prefix="/documents", tags=["Documents"])
app.include_router(rag.router, prefix="/rag", tags=["AI Search"])


@app.get("/")
def root():
    return {
        "status": "success",
        "message": "🚀 API is running"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy"
    }
@app.on_event("startup")
def startup_event():
    print("🚀 Indexing all documents on startup...")
    index_all_documents()