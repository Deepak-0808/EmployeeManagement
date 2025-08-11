import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import ProjectDetails from "./pages/ProjectDetails";
import ProjectForm from "./components/ProjectForm";
import TaskForm from "./components/TaskForm";
import EditProject from "./components/EditProject";
import TaskUpdate from "./components/TaskUpdate";
import "./App.css";

function App() {
  const token = localStorage.getItem("token");

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={token ? <Navigate to="/dashboard" /> : <Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={token ? <Dashboard /> : <Navigate to="/login" />} />
        <Route path="/projects/:id" element={token ? <ProjectDetails /> : <Navigate to="/login" />} />
        <Route path="/add-project" element={token ? <ProjectForm /> : <Navigate to="/login" />} />
        <Route path="/add-task/:projectId" element={token ? <TaskForm /> : <Navigate to="/login" />} />
        <Route path="/edit-project/:id" element={token ? <EditProject /> : <Navigate to="/login" />} />
        <Route path="/edit-task/:id" element={token ? <TaskUpdate /> : <Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;
