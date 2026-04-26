import PyPDF2

def extract_text(file_path):
    text = ""

    try:
        if file_path.lower().endswith(".pdf"):
            with open(file_path, "rb") as f:
                reader = PyPDF2.PdfReader(f)

                for page in reader.pages:
                    content = page.extract_text()
                    if content:
                        text += content

        else:
            
            with open(file_path, "r", encoding="utf-8", errors="ignore") as f:
                text = f.read()

    except Exception as e:
        print("❌ Extraction Error:", e)

    return text.strip()