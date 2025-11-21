import { Link } from "react-router-dom";

export default function Sidebar({ role }) {
  return (
    <div className="w-60 p-4 min-h-screen bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700">
      <h2 className="text-green-700 dark:text-green-400 font-bold text-xl mb-4">
        Meniu
      </h2>

      <ul className="space-y-2">
        <li>
          <Link
            className="text-gray-700 dark:text-gray-200 hover:text-green-700 dark:hover:text-green-400"
            to="/dashboard"
          >
            Acasă
          </Link>
        </li>
        <li>
          <Link
            className="text-gray-700 dark:text-gray-200 hover:text-green-700 dark:hover:text-green-400"
            to="/courses"
          >
            Cursuri STEM
          </Link>
        </li>

        {role === "profesor" && (
          <li>
            <Link
              className="text-gray-700 dark:text-gray-200 hover:text-green-700 dark:hover:text-green-400"
              to="/dashboard/upload"
            >
              Adaugă lecție
            </Link>
          </li>
        )}

        <li>
          <Link
            className="text-gray-700 dark:text-gray-200 hover:text-red-700 dark:hover:text-red-400"
            to="/logout"
          >
            Deconectare
          </Link>
        </li>
      </ul>
    </div>
  );
}
