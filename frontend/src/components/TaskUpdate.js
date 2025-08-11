import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../api";

export default function TaskUpdate() {
  const { taskId } = useParams();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("todo");
  const [dueDate, setDueDate] = useState("");
  const [projectId, setProjectId] = useState(null);
  const navigate = useNavigate();


  useEffect(() => {
    const fetchTask = async () => {
      try {
        const { data: task } = await API.get(`/tasks/getTasks/${taskId}`);
        

        setTitle(task.title);
        setDescription(task.description || "");
        setStatus(task.status || "todo");
        setDueDate(task.dueDate ? task.dueDate.split("T")[0] : "");
        setProjectId(task.project);
      } catch (err) {
        alert(err.response?.data?.message || "Error fetching task");
      }
    };
    fetchTask();
  }, [taskId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.put(`/tasks/updateTask/${taskId}`, {
        title,
        description,
        status,
        dueDate,
      });
      navigate(`/projects/${projectId}`);
    } catch (err) {
      alert(err.response?.data?.message || "Error updating task");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br p-5">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-lg p-8 border border-blue-100">
        <h2 className="text-3xl font-bold text-center text-blue-700 mb-6">
          Update Task
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Task Title
            </label>
            <input
              type="text"
              placeholder="Enter task title"
              className="border border-gray-300 p-3 w-full rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Description
            </label>
            <textarea
              placeholder="Enter task description"
              className="border border-gray-300 p-3 w-full rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition min-h-[120px]"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Status
            </label>
            <select
              className="border border-gray-300 p-3 w-full rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="todo">To Do</option>
              <option value="in-progress">In Progress</option>
              <option value="done">Done</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Due Date
            </label>
            <input
              type="date"
              className="border border-gray-300 p-3 w-full rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-4 pt-4">
            <button
              type="submit"
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-lg font-semibold shadow-md transition-transform transform hover:scale-[1.02]"
            >
              Update Task
            </button>
            <button
              type="button"
              onClick={() => navigate(`/projects/${projectId || ""}`)}
              className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-3 rounded-lg font-semibold shadow-md transition-transform transform hover:scale-[1.02]"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
