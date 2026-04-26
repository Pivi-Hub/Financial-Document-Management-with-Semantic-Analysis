from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from app.services.rag_service import search_documents

router = APIRouter()


class QueryRequest(BaseModel):
    query: str


@router.post("/search")
def search(req: QueryRequest):
    try:
        if not req.query.strip():
            raise HTTPException(status_code=400, detail="Query is empty")

        results = search_documents(req.query)

        return {"results": results}

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))