import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api";

export default function Dashboard() {
  const [projects, setProjects] = useState([]);

  const fetchProjects = async () => {
    try {
      const { data } = await API.get("/projects/getProjects");
      setProjects(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  return (
    <div className="p-5 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold text-gray-800">My Projects</h2>
        <Link
          to="/add-project"
          className="bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded-md shadow"
        >
          Add Project
        </Link>
      </div>

      {projects.length === 0 ? (
        <p className="text-gray-500">No projects found. Start by adding one!</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <Link
              key={project._id}
              to={`/projects/${project._id}`}
              className="border rounded-lg p-4 shadow hover:shadow-lg hover:bg-gray-50 transition"
            >
              <h3 className="font-semibold text-lg text-gray-700">{project.title}</h3>
              <p className="text-gray-600 text-sm mt-2 line-clamp-3">
                {project.description}
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
