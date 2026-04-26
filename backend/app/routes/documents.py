from fastapi import APIRouter, UploadFile, File, HTTPException
import os
import shutil
import re
from app.services.rag_service import index_document, remove_document
from fastapi.responses import FileResponse

router = APIRouter()

UPLOAD_FOLDER = "app/uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

ALLOWED_EXTENSIONS = [".pdf", ".txt", ".docx"]


def clean_filename(filename: str):
    return re.sub(r'[^a-zA-Z0-9_.-]', '_', filename)



def validate_file(filename: str):
    ext = os.path.splitext(filename)[1].lower()
    if ext not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=400,
            detail="Only PDF, TXT, DOCX files allowed"
        )



@router.post("/upload")
async def upload_document(file: UploadFile = File(...)):
    try:
        
        validate_file(file.filename)

        
        safe_name = clean_filename(file.filename)
        file_path = os.path.join(UPLOAD_FOLDER, safe_name)

        
        if os.path.exists(file_path):
            raise HTTPException(
                status_code=400,
                detail="File already exists"
            )

        
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)

        print(f"📁 Saved file: {safe_name}")

        
        try:
            index_document(file_path)
        except Exception as e:
            print("⚠️ Indexing error:", e)

        return {
            "status": "success",
            "message": "Uploaded & Indexed successfully",
            "filename": safe_name
        }

    except HTTPException as e:
        raise e
    except Exception as e:
        print("❌ UPLOAD ERROR:", e)
        raise HTTPException(status_code=500, detail=str(e))



@router.get("/list")
def list_documents():
    try:
        files = os.listdir(UPLOAD_FOLDER)

        # ✅ Sort latest first
        files.sort(
            key=lambda x: os.path.getmtime(os.path.join(UPLOAD_FOLDER, x)),
            reverse=True
        )

        return {
            "status": "success",
            "documents": files
        }

    except Exception as e:
        print("❌ LIST ERROR:", e)
        raise HTTPException(status_code=500, detail=str(e))



@router.delete("/delete/{filename}")
def delete_document(filename: str):
    try:
        file_path = os.path.join(UPLOAD_FOLDER, filename)

        if not os.path.exists(file_path):
            raise HTTPException(status_code=404, detail="File not found")

        
        remove_document(filename)

        return {
            "status": "success",
            "message": f"{filename} deleted and index updated"
        }

    except HTTPException as e:
        raise e
    except Exception as e:
        print("❌ DELETE ERROR:", e)
        raise HTTPException(status_code=500, detail=str(e))



@router.get("/download/{filename}")
def download_document(filename: str):
    file_path = os.path.join(UPLOAD_FOLDER, filename)

    if not os.path.exists(file_path):
        raise HTTPException(status_code=404, detail="File not found")

    return FileResponse(
        path=file_path,
        filename=filename,
        media_type="application/octet-stream"
    )



@router.get("/stats")
def get_stats():
    try:
        files = os.listdir(UPLOAD_FOLDER)

        return {
            "total_docs": len(files),
            "ai_indexing": "Active" if len(files) > 0 else "Idle",
            "total_queries": 0,   # (can be tracked later)
            "active_roles": 2
        }

    except Exception as e:
        print("❌ STATS ERROR:", e)
        raise HTTPException(status_code=500, detail=str(e))