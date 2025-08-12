import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import API from "../api";

export default function ProjectDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const { data: projects } = await API.get("/projects/getProjects");
      setProject(projects.find((p) => p._id === id));

      const { data: taskList } = await API.get(`/tasks/getTasks/${id}`);
      setTasks(taskList);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteProject = async () => {
    if (window.confirm("Are you sure you want to delete this project?")) {
      try {
        await API.delete(`/projects/deleteProject/${id}`);
        alert("Project deleted successfully!");
        navigate("/projects");
      } catch (err) {
        console.error(err);
        alert("Failed to delete project.");
      }
    }
  };

  const handleDeleteTask = async (taskId) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      try {
        await API.delete(`/tasks/deleteTask/${taskId}`);
        alert("Task deleted successfully!");
        fetchData();
      } catch (err) {
        console.error(err);
        alert("Failed to delete task.");
      }
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const statusColors = {
    Pending: "bg-yellow-100 text-yellow-700",
    "In Progress": "bg-blue-100 text-blue-700",
    Completed: "bg-green-100 text-green-700",
  };

  if (loading) {
    return (
      <div className="p-10 text-center text-gray-500 animate-pulse">
        Loading project details...
      </div>
    );
  }

  if (!project) {
    return (
      <div className="p-10 text-center text-gray-500">Project not found.</div>
    );
  }

  return (
    <div className="p-6 max-w-5xl mx-auto">

      <div className="bg-gradient-to-r from-blue-300 to-indigo-400 text-white p-6 rounded-xl shadow-lg mb-6">
        <h2 className="text-3xl font-bold mb-2">{project.title}</h2>
        <p className="opacity-90">{project.description}</p>
      </div>


      <div className="flex gap-3 mb-6">
        <Link
          to={`/edit-project/${project._id}`}
          className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg shadow-md transition"
        >
          ✏️ Edit Project
        </Link>
        <button
          onClick={handleDeleteProject}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg shadow-md transition"
        >
          🗑 Delete Project
        </button>
      </div>


      <div className="mb-6">
        <Link
          to={`/add-task/${project._id}`}
          className="bg-green-500 hover:bg-green-600 transition text-white px-5 py-2 rounded-lg shadow-md"
        >
          ➕ Add Task
        </Link>
      </div>


      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {tasks.length > 0 ? (
          tasks.map((task) => (
            <div
              key={task._id}
              className="bg-white border border-gray-200 rounded-xl shadow hover:shadow-lg transition p-5 flex flex-col justify-between"
            >
              <div>
                <h3 className="font-semibold text-lg mb-2">{task.title}</h3>
                <p className="text-gray-600 text-sm">{task.description}</p>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <span
                  className={`px-3 py-1 text-xs rounded-full font-medium ${statusColors[task.status] || "bg-gray-100 text-gray-700"
                    }`}
                >
                  {task.status}
                </span>
              </div>

              <div className="flex gap-2 mt-4">
                <Link
                  to={`/edit-task/${task._id}`}
                  state={{ task }}
                  className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded text-sm shadow"
                >
                  ✏️ Edit
                </Link>
                <button
                  onClick={() => handleDeleteTask(task._id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm shadow"
                >
                  🗑 Delete
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-500 col-span-full text-center">
            No tasks available for this project.
          </p>
        )}
      </div>
    </div>
  );
}
