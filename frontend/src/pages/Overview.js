import { useEffect, useState } from "react";
import axios from "axios";

export default function Overview() {
  const [stats, setStats] = useState({
    total_docs: 0,
    ai_indexing: "Loading...",
    total_queries: 0,
    active_roles: 0
  });

  const [loading, setLoading] = useState(true);

  const fetchStats = async () => {
    try {
      const res = await axios.get(
        "http://127.0.0.1:8000/documents/stats"
      );
      setStats(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  return (
    <div className="main">
      <h2>Executive Dashboard</h2>

      {/* Stats */}
      <div className="stats">
        <div className="stat-box">
          <h4>Total Docs</h4>
          <h2>{loading ? "..." : stats.total_docs}</h2>
        </div>

        <div className="stat-box">
          <h4>AI Indexing</h4>
          <h2 className="green">
            {loading ? "..." : stats.ai_indexing}
          </h2>
        </div>

        <div className="stat-box">
          <h4>Total Queries</h4>
          <h2>{loading ? "..." : stats.total_queries}</h2>
        </div>

        <div className="stat-box">
          <h4>Active Roles</h4>
          <h2>{loading ? "..." : stats.active_roles}</h2>
        </div>
      </div>

      {/* Graph Section */}
      <div className="graph">
        <h3>System Activity</h3>

        <p className="green">▲ Growth Trend</p>
        <p className="red">▼ Risk Increase</p>

        <p style={{ marginTop: "10px", fontSize: "12px" }}>
          (Graph integration can be added here)
        </p>
      </div>
    </div>
  );
}