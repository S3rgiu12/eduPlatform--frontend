import { NavLink, Outlet, useLocation } from "react-router-dom";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export default function DashboardLayout() {
  const { darkMode, setDarkMode } = useContext(ThemeContext);
  const location = useLocation();

  // Setează titlul din header în funcție de pagina curentă
  const getAdminTitle = () => {
    if (location.pathname.includes("adminit")) return "👨‍💻 Admin IT – SergiuDES";
    if (location.pathname.includes("adminmath")) return "🧮 Admin Matematică – Prof. Geanina";
    if (location.pathname.includes("adminnature")) return "🌲 Admin Mediu – Prof. Vasile";
    return "👤 Dashboard general";
  };

  const navLinkClasses = ({ isActive }) =>
    `block px-3 py-2 rounded-lg transition font-medium ${
      isActive
        ? "bg-blue-600 text-white dark:bg-blue-500"
        : "text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
    }`;

  return (
    <div className={`flex min-h-screen ${darkMode ? "dark bg-gray-900" : "bg-gray-100"} transition-all`}>
      
      {/* Sidebar */}
      <aside className="w-64 bg-white dark:bg-gray-800 shadow-lg p-6 flex flex-col">
        <h2 className="text-2xl font-bold mb-8 text-blue-600 dark:text-blue-400">
          EduPlatform
        </h2>

        {/* Navigație */}
        <nav className="space-y-2">
          <NavLink className={navLinkClasses} to="/dashboard">📊 Dashboard</NavLink>
          <NavLink className={navLinkClasses} to="/dashboard/courses">📘 Courses</NavLink>
          <NavLink className={navLinkClasses} to="/dashboard/adminit">👨‍💻 Admin IT</NavLink>
          <NavLink className={navLinkClasses} to="/dashboard/adminmath">🧮 Admin Matematică</NavLink>
          <NavLink className={navLinkClasses} to="/dashboard/adminnature">🌲 Admin Mediu</NavLink>
          <NavLink className={navLinkClasses} to="/dashboard/profile">⚙️ Profil</NavLink>
        </nav>

        {/* Acțiuni */}
        <div className="mt-auto pt-6 border-t dark:border-gray-700">
          <button
          onClick={() => setDarkMode((prev) => !prev)}
          className="w-full py-2 bg-gray-200 dark:bg-gray-700 dark:text-white rounded-lg hover:opacity-80 mb-3 transition"
      >
      {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
      </button>


          <button className="w-full py-2 text-red-600 font-medium dark:text-red-400 hover:underline">
            Logout
          </button>
        </div>
      </aside>

      {/* Conținut principal */}
      <div className="flex-1 flex flex-col">
        <header className="bg-white dark:bg-gray-800 shadow p-4 flex justify-end">
          <span className="font-medium text-gray-600 dark:text-gray-300">{getAdminTitle()}</span>
        </header>

        <main className="p-6 text-gray-800 dark:text-gray-200 flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
