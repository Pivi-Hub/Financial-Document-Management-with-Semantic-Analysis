import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Overview from "./pages/Overview";
import Search from "./pages/Search";
import Documents from "./pages/Documents";
import Permissions from "./pages/Permissions";
import "./styles.css";

export default function App() {
  const [page, setPage] = useState("overview");

  return (
    <div className="container">
      <Sidebar setPage={setPage} page={page} />

      {page === "overview" && <Overview />}
      {page === "search" && <Search />}
      {page === "docs" && <Documents />}
      {page === "perm" && <Permissions />}
    </div>
  );
}