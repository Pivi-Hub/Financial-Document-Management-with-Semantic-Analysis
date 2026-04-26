import { useEffect, useState } from "react";
import axios from "axios";
import UploadModal from "../components/UploadModal";

export default function Documents() {
  const [docs, setDocs] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);

  
  const fetchDocs = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://127.0.0.1:8000/documents/list");
      setDocs(res.data.documents || []);
    } catch (err) {
      console.error(err);
      alert("❌ Failed to load documents");
    } finally {
      setLoading(false);
    }
  };

 
  const deleteDoc = async (name) => {
    try {
      await axios.delete(
        `http://127.0.0.1:8000/documents/delete/${name}`
      );
      fetchDocs();
    } catch (err) {
      console.error(err);
      alert("❌ Delete failed");
    }
  };

  
  const downloadDoc = async (name) => {
    try {
      const res = await axios.get(
        `http://127.0.0.1:8000/documents/download/${name}`,
        { responseType: "blob" }
      );

      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", name);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      console.error(err);
      alert("❌ Download failed");
    }
  };

  useEffect(() => {
    fetchDocs();
  }, []);

  return (
    <div className="main">
      <h2>📂 Document Repository</h2>

      {/* Upload Button */}
      <div style={{ textAlign: "right", marginBottom: "20px" }}>
        <button className="btn" onClick={() => setShowModal(true)}>
          📤 Upload Doc
        </button>
      </div>

      <div className="card">
        {/* Loading */}
        {loading && <p>⏳ Loading documents...</p>}

        {/* Empty */}
        {!loading && docs.length === 0 && (
          <p>No documents uploaded</p>
        )}

        {/* Documents */}
        {docs.map((doc, i) => (
          <div className="doc-row" key={i}>
            <span className="doc-name">📄 {doc}</span>

            <div className="doc-actions">
              {/* 💾 Download */}
              <button
                className="icon-btn"
                title="Download"
                onClick={() => downloadDoc(doc)}
              >
                💾
              </button>

              {/* 🗑️ Delete */}
              <button
                className="icon-btn delete"
                title="Delete"
                onClick={() => deleteDoc(doc)}
              >
                🗑️
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Upload Modal */}
      {showModal && (
        <UploadModal
          close={() => setShowModal(false)}
          refreshDocs={fetchDocs}
        />
      )}
    </div>
  );
}