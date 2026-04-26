import { useState } from "react";
import axios from "axios";

export default function Search() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const search = async () => {
    if (!query.trim()) {
      setError("Please enter a query");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setResults([]);

      const res = await axios.post(
        "http://127.0.0.1:8000/rag/search",
        { query }
      );

      setResults(res.data.results || []);
    } catch (err) {
      console.error(err);
      setError("⚠️ API error or backend issue");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="main">
      <h2>Semantic Intelligence</h2>

      {/* 🔍 Search Box */}
      <div className="card">
        <input
          className="search-input"
          placeholder="Ask your financial documents..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <button className="btn" onClick={search}>
          Analyze
        </button>

        {loading && <p>🔄 Searching...</p>}
        {error && <p className="red">{error}</p>}
      </div>

      {/* 📊 Results Section */}
      <div className="card">
        <h3>Results</h3>

        {/* Loading */}
        {loading && <p>🔄 Searching...</p>}

        {/* No Results */}
        {!loading && results.length === 0 && !error && (
          <p>⚠️ No documents indexed yet</p>
        )}

        {/* Results List */}
        {!loading && results.length > 0 && (
          <div>
            {results.map((r, i) => (
              <div key={i} className="result-card">
                <p className="result-text">
                  {typeof r === "string" ? r : r.text}
                </p>

                {typeof r !== "string" && (
                  <span className="result-source">
                    📄 {r.source}
                  </span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}