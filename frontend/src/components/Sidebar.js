export default function Sidebar({ setPage, page }) {
  return (
    <div className="sidebar">
      <div className="logo">Nimap X Pallav</div>

      <div className={`menu-item ${page==="overview" && "active"}`} onClick={()=>setPage("overview")}>
        Overview
      </div>

      <div className={`menu-item ${page==="search" && "active"}`} onClick={()=>setPage("search")}>
        Semantic Search
      </div>

      <div className={`menu-item ${page==="docs" && "active"}`} onClick={()=>setPage("docs")}>
        Documents
      </div>

      <div className={`menu-item ${page==="perm" && "active"}`} onClick={()=>setPage("perm")}>
        Permissions
      </div>
    </div>
  );
}