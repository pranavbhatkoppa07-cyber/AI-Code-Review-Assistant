import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import toast from "react-hot-toast";

import {
  FaFolderOpen,
  FaPlusCircle,
  FaSearch,
  FaTrash,
  FaArrowRight,
} from "react-icons/fa";

import MainLayout from "../layouts/MainLayout";

import {
  getProjects,
  createProject,
  deleteProject,
} from "../services/project";

function Projects() {
  const navigate = useNavigate();

  const [projects, setProjects] = useState([]);
  const [projectName, setProjectName] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      const response = await getProjects();
      setProjects(response.data.projects || []);
    } catch (error) {
      console.error(error);
      toast.error("Unable to load projects.");
    }
  };

  const handleCreate = async () => {
    if (!projectName.trim()) {
      toast.error("Please enter a project name.");
      return;
    }

    setLoading(true);

    try {
      await createProject({
        name: projectName,
        description: "Created from React Frontend",
      });

      toast.success("Project created successfully!");

      setProjectName("");

      loadProjects();
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Unable to create project."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this project?"
    );

    if (!confirmDelete) return;

    try {
      await deleteProject(id);

      toast.success("Project deleted successfully!");

      loadProjects();
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Delete failed."
      );
    }
  };

  const filteredProjects = projects.filter((project) =>
    project.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <MainLayout>

      {/* Header */}

      <div className="mb-8">

        <h1 className="text-4xl font-bold">
          Projects
        </h1>

        <p className="text-gray-500 mt-2">
          Create and manage your AI Code Review projects.
        </p>

      </div>

      {/* Create Project */}

      <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">

        <div className="flex items-center gap-3 mb-5">

          <FaPlusCircle
            size={28}
            className="text-blue-600"
          />

          <h2 className="text-2xl font-bold">
            Create New Project
          </h2>

        </div>

        <input
          type="text"
          placeholder="Enter Project Name..."
          value={projectName}
          onChange={(e) =>
            setProjectName(e.target.value)
          }
          className="border border-gray-300 rounded-lg p-3 w-full mb-5 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button
          onClick={handleCreate}
          disabled={loading}
          className={`px-6 py-3 rounded-lg text-white font-semibold transition ${
            loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {loading ? "Creating..." : "Create Project"}
        </button>

      </div>

      {/* Search */}

      <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">

        <div className="flex items-center gap-3">

          <FaSearch className="text-gray-500" />

          <input
            type="text"
            placeholder="Search Project..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="flex-1 outline-none"
          />

        </div>

      </div>

      {/* Projects */}

      {filteredProjects.length === 0 ? (

        <div className="bg-white rounded-2xl shadow-lg p-10 text-center">

          <FaFolderOpen
            size={60}
            className="mx-auto text-gray-400 mb-4"
          />

          <h2 className="text-2xl font-bold">
            No Projects Found
          </h2>

          <p className="text-gray-500 mt-2">
            Create a project to get started.
          </p>

        </div>

      ) : (

        <div className="grid md:grid-cols-2 gap-6">

          {filteredProjects.map((project) => (

            <motion.div
              key={project.id}
              whileHover={{
                scale: 1.03,
              }}
              transition={{
                duration: 0.2,
              }}
              className="bg-white rounded-2xl shadow-lg p-6"
            >

              <div className="flex items-center gap-3 mb-4">

                <FaFolderOpen
                  size={30}
                  className="text-blue-600"
                />

                <h2 className="text-2xl font-bold">
                  {project.name}
                </h2>

              </div>

              <p className="text-gray-600 mb-6">
                {project.description}
              </p>

              <div className="flex gap-3">

                <button
                  onClick={() =>
                    navigate(`/upload/${project.id}`)
                  }
                  className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg transition"
                >
                  <FaArrowRight />
                  Open
                </button>

                <button
                  onClick={() =>
                    handleDelete(project.id)
                  }
                  className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg transition"
                >
                  <FaTrash />
                  Delete
                </button>

              </div>

            </motion.div>

          ))}

        </div>

      )}

    </MainLayout>
  );
}

export default Projects;