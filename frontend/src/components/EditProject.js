import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../api";

export default function EditProject() {
    const { id } = useParams();
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [status, setStatus] = useState("active");
    const navigate = useNavigate();

    useEffect(() => {
        const fetchProject = async () => {
            try {
                const { data: projects } = await API.get("/projects/getProjects");
                const project = projects.find((p) => p._id === id);

                if (project) {
                    setTitle(project.title);
                    setDescription(project.description);
                    setStatus(project.status);
                } else {
                    alert("Project not found");
                    navigate("/dashboard");
                }
            } catch (err) {
                alert(err.response?.data?.message || "Error fetching project details");
            }
        };
        fetchProject();
    }, [id, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await API.put(`/projects/updateProject/${id}`, { title, description, status });
            navigate("/dashboard");
        } catch (err) {
            alert(err.response?.data?.message || "Error updating project");
        }
    };

    return (
        <div className="flex justify-center items-center min-h-screen bg-gradient-to-br">
            <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-lg border border-gray-200">
                <h2 className="text-3xl font-bold text-center text-blue-600 mb-6">
                    Edit Project
                </h2>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <input
                        type="text"
                        placeholder="Project Title"
                        className="border border-gray-300 p-3 w-full rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />

                    <textarea
                        placeholder="Project Description"
                        className="border border-gray-300 p-3 w-full rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
                        rows="4"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />

                    <select
                        className="border border-gray-300 p-3 w-full rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                    >
                        <option value="active">Active</option>
                        <option value="completed">Completed</option>
                    </select>

                    <div className="flex gap-4 justify-center">
                        <button
                            type="submit"
                            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg shadow-md transition"
                        >
                            Update Project
                        </button>
                        <button
                            type="button"
                            onClick={() => navigate("/dashboard")}
                            className="bg-gray-300 hover:bg-gray-400 text-black px-6 py-2 rounded-lg shadow-md transition"
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
