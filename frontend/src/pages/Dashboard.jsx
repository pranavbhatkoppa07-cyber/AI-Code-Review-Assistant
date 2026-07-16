import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import {
  getDashboardStats,
  getRecentReviews,
} from "../services/dashboard";

import {
  FaUsers,
  FaFolderOpen,
  FaFileCode,
  FaRobot,
  FaStar,
  FaPlusCircle,
  FaUpload,
} from "react-icons/fa";

function Dashboard() {
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    total_users: 0,
    total_projects: 0,
    total_files: 0,
    total_reviews: 0,
    average_score: 0,
  });

  const [recentReviews, setRecentReviews] = useState([]);

  useEffect(() => {
    fetchStats();
    fetchRecentReviews();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await getDashboardStats();
      setStats(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchRecentReviews = async () => {
    try {
      const response = await getRecentReviews();
      setRecentReviews(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const cards = [
    {
      title: "Users",
      value: stats.total_users,
      icon: <FaUsers size={38} />,
      color: "bg-blue-500",
    },
    {
      title: "Projects",
      value: stats.total_projects,
      icon: <FaFolderOpen size={38} />,
      color: "bg-green-500",
    },
    {
      title: "Files",
      value: stats.total_files,
      icon: <FaFileCode size={38} />,
      color: "bg-yellow-500",
    },
    {
      title: "Reviews",
      value: stats.total_reviews,
      icon: <FaRobot size={38} />,
      color: "bg-purple-500",
    },
    {
      title: "Average Score",
      value: stats.average_score,
      icon: <FaStar size={38} />,
      color: "bg-red-500",
    },
  ];

  return (
    <MainLayout>

      {/* Header */}
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-gray-800">
          AI Code Review Dashboard
        </h1>

        <p className="text-gray-500 mt-2">
          Monitor projects, uploads, AI reviews and overall code quality from one place.
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-6">

        {cards.map((card, index) => (

          <div
            key={index}
            className={`${card.color} rounded-2xl shadow-lg p-6 text-white hover:scale-105 transition duration-300`}
          >

            <div className="flex justify-between items-center">

              <div>

                <h2 className="text-lg">
                  {card.title}
                </h2>

                <p className="text-4xl font-bold mt-3">
                  {card.value}
                </p>

              </div>

              <div>
                {card.icon}
              </div>

            </div>

          </div>

        ))}

      </div>

      {/* Quick Actions */}

      <div className="bg-white rounded-2xl shadow-lg mt-10 p-8">

        <h2 className="text-2xl font-bold mb-6">
          Quick Actions
        </h2>

        <div className="flex flex-wrap gap-5">

          <button
            onClick={() => navigate("/projects")}
            className="flex items-center gap-3 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition"
          >
            <FaPlusCircle />

            Manage Projects

          </button>

          <button
            onClick={() => navigate("/projects")}
            className="flex items-center gap-3 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg transition"
          >
            <FaUpload />

            Upload New File

          </button>

        </div>

      </div>

      {/* About */}

      <div className="bg-white rounded-2xl shadow-lg mt-10 p-8">

        <h2 className="text-2xl font-bold mb-4">
          AI Code Review Assistant
        </h2>

        <p className="text-gray-700 leading-8">

          This dashboard provides an overview of your AI-powered
          Code Review platform.

          Upload Python files,

          analyze them using

          <strong> Pylint</strong>,

          <strong> Bandit</strong>,

          <strong> Radon</strong>

          and

          <strong> Ollama AI</strong>,

          generate intelligent review reports,

          and download professional PDF reports.

        </p>

      </div>

      {/* Recent Reviews */}

      <div className="bg-white rounded-2xl shadow-lg mt-10 p-8">

        <h2 className="text-2xl font-bold mb-6">

          Recent Reviews

        </h2>

        {recentReviews.length === 0 ? (

          <div className="text-center py-8 text-gray-500">

            No reviews available yet.

          </div>

        ) : (

          <table className="w-full border-collapse">

            <thead>

              <tr className="bg-gray-100">

                <th className="border p-3 text-left">
                  Review ID
                </th>

                <th className="border p-3 text-left">
                  File
                </th>

                <th className="border p-3 text-left">
                  Score
                </th>

                <th className="border p-3 text-left">
                  Created At
                </th>

              </tr>

            </thead>

            <tbody>

              {recentReviews.map((review) => (

                <tr key={review.id}>

                  <td className="border p-3">
                    {review.id}
                  </td>

                  <td className="border p-3">
                    {review.filename}
                  </td>

                  <td className="border p-3">

                    <span
                      className={`px-3 py-1 rounded-full text-white font-bold ${
                        review.score >= 8
                          ? "bg-green-500"
                          : review.score >= 5
                          ? "bg-yellow-500"
                          : "bg-red-500"
                      }`}
                    >
                      {review.score}/10
                    </span>

                  </td>

                  <td className="border p-3">
                    {review.created_at}
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        )}

      </div>

    </MainLayout>
  );
}

export default Dashboard;