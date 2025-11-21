import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-green-600 text-white p-4 flex justify-between items-center shadow-md">
      <h1 className="font-bold text-xl">EduPlatform</h1>
      <div>
        <Link className="mr-4 hover:underline" to="dashboard/courses">Cursuri</Link>
        <Link className="mr-4 hover:underline" to="/dashboard">Dashboard</Link>
        <Link className="hover:underline" to="/">Login</Link>
      </div>
    </nav>
  );
}
