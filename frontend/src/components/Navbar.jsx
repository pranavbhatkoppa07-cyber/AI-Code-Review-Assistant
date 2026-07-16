import { FaBell, FaUserCircle } from "react-icons/fa";

function Navbar() {

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (

    <header className="bg-white shadow-md sticky top-0 z-50">

      <div className="flex justify-between items-center px-8 py-5">

        {/* Left */}

        <div>

          <h1 className="text-3xl font-bold text-slate-800">
            AI Code Review Assistant
          </h1>

          <p className="text-gray-500 text-sm mt-1">
            Welcome back! 👋
          </p>

        </div>

        {/* Right */}

        <div className="flex items-center gap-6">

          <div className="hidden md:block text-right">

            <p className="font-semibold text-gray-700">
              {today}
            </p>

            <p className="text-sm text-gray-500">
              Happy Coding 🚀
            </p>

          </div>

          <button className="relative">

            <FaBell
              size={24}
              className="text-gray-600 hover:text-blue-600 transition"
            />

            <span className="absolute -top-2 -right-2 w-3 h-3 bg-red-500 rounded-full"></span>

          </button>

          <div className="flex items-center gap-3">

            <FaUserCircle
              size={40}
              className="text-blue-600"
            />

            <div className="hidden md:block">

              <h3 className="font-semibold">
                User
              </h3>

              <p className="text-sm text-gray-500">
                AI Reviewer
              </p>

            </div>

          </div>

        </div>

      </div>

    </header>

  );
}

export default Navbar;