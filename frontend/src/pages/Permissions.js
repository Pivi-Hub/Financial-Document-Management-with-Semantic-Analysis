export default function Permissions() {
  return (
    <div className="main">
      <h2>Role-Based Access Control</h2>

      <div className="card">
        <h3>Admin</h3>
        <p className="green">✔ Upload Documents</p>
        <p className="green">✔ Manage Users</p>
        <p className="green">✔ Delete Docs</p>
      </div>

      <div className="card">
        <h3>Financial Analyst</h3>
        <p className="green">✔ Upload Docs</p>
        <p className="red">✖ Manage Users</p>
      </div>
    </div>
  );
}