import axios from "axios";

export default function UploadButton({ refreshDocs }) {

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    await axios.post("http://127.0.0.1:8000/documents/upload", formData);

    refreshDocs(); 
  };

  return (
    <div style={{
      position: "fixed",
      bottom: "30px",
      right: "30px"
    }}>
      <label className="btn">
        📤 Upload
        <input
          type="file"
          hidden
          onChange={handleUpload}
        />
      </label>
    </div>
  );
}