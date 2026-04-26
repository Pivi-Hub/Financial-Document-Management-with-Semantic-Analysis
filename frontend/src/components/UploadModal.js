import { useState } from "react";
import axios from "axios";

export default function UploadModal({ close, refreshDocs }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const uploadFile = async () => {
  if (!file) return alert("Select file");

  const formData = new FormData();
  formData.append("file", file);

  try {
    setLoading(true);

    const res = await axios.post(
      "http://127.0.0.1:8000/documents/upload",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      }
    );

    alert("✅ " + res.data.message);

    refreshDocs();
    close();

  } catch (err) {
    console.error("UPLOAD ERROR:", err.response?.data || err.message);

    alert(
      err.response?.data?.detail ||
      "❌ Upload failed - check backend terminal"
    );
  } finally {
    setLoading(false);
  }
  };

  return (
    <div style={overlay}>
      <div style={modal}>
        <h3>Upload Document</h3>

        <input type="file" onChange={(e)=>setFile(e.target.files[0])} />

        <div style={{marginTop:20}}>
          <button className="btn" onClick={uploadFile}>
            {loading ? "Uploading..." : "Upload"}
          </button>

          <button onClick={close} style={cancelBtn}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

const overlay = {
  position: "fixed",
  top:0,
  left:0,
  width:"100%",
  height:"100%",
  background:"rgba(0,0,0,0.7)",
  display:"flex",
  justifyContent:"center",
  alignItems:"center"
};

const modal = {
  background:"#1c1c1c",
  padding:"30px",
  borderRadius:"12px",
  width:"300px"
};

const cancelBtn = {
  marginLeft:"10px",
  padding:"10px",
  background:"#333",
  color:"white",
  border:"none",
  borderRadius:"8px"
};