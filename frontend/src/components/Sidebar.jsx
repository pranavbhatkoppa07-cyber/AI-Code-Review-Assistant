import { NavLink, useNavigate } from "react-router-dom";

import {
  FaHome,
  FaFolderOpen,
  FaRobot,
  FaSignOutAlt,
} from "react-icons/fa";

function Sidebar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const menuItems = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: <FaHome />,
    },
    {
      name: "Projects",
      path: "/projects",
      icon: <FaFolderOpen />,
    },
  ];

  return (
    <aside className="w-72 min-h-screen bg-slate-900 text-white flex flex-col shadow-2xl">

      {/* Logo */}
      <div className="p-8 border-b border-slate-700">

        <div className="flex items-center gap-4">

          <div className="bg-blue-600 p-4 rounded-2xl shadow-lg">
            <FaRobot size={30} />
          </div>

          <div>
            <h1 className="text-2xl font-bold">
              AI Reviewer
            </h1>

            <p className="text-sm text-slate-400">
              Code Review Assistant
            </p>

            <span className="inline-block mt-2 bg-blue-700 px-2 py-1 rounded text-xs">
              Version 1.0
            </span>
          </div>

        </div>

      </div>

      {/* Navigation */}
      <nav className="flex-1 px-5 py-6 space-y-3">

        {menuItems.map((item) => (

          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-4 px-5 py-4 rounded-xl transition-all duration-300 font-medium ${
                isActive
                  ? "bg-blue-600 text-white shadow-lg"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white hover:translate-x-1"
              }`
            }
          >
            <span className="text-xl">
              {item.icon}
            </span>

            {item.name}

          </NavLink>

        ))}

      </nav>

      {/* Footer */}
      <div className="border-t border-slate-700 p-6">

        <button
          onClick={logout}
          className="w-full flex items-center justify-center gap-3 bg-red-600 hover:bg-red-700 transition-all duration-300 py-3 rounded-xl font-semibold shadow-lg"
        >
          <FaSignOutAlt />
          Logout
        </button>

        <div className="text-center mt-6 text-xs text-slate-500">
          Powered by AI • 2026
        </div>

      </div>

    </aside>
  );
}

export default Sidebar;