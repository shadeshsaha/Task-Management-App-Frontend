import { Link, Route, Routes } from "react-router-dom";
import AddTask from "./components/AddTask";
import Dashboard from "./components/Dashboard";
import EditTask from "./components/EditTask";

export default function App() {
  return (
    <div className="container">
      <div className="header" style={{ marginBottom: 18 }}>
        <h1>Task Manager</h1>
        <div style={{ display: "flex", gap: 8 }}>
          <Link to="/" className="button">
            Dashboard
          </Link>
          <Link to="/add" className="button primary">
            Add Task
          </Link>
        </div>
      </div>

      <Routes>
        {/* 3 Pages routes */}
        <Route path="/" element={<Dashboard />} />
        <Route path="/add" element={<AddTask />} />
        <Route path="/task/:id" element={<EditTask />} />
      </Routes>
    </div>
  );
}
