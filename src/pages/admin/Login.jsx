import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
     const res = await fetch("http://localhost:5000/api/login", {
 
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!data.success) {
        setMessage(`❌ ${data.message || "Email sau parolă incorectă"}`);
        return;
      }

      // ✅ Salvăm tokenul în localStorage
      localStorage.setItem("token", data.token);
      localStorage.setItem("userGrade", data.grade);

      setMessage(`✅ Bun venit, ${data.name}! Redirecționare...`);

      // 🔁 Redirecționare în funcție de gradul din baza de date
    // 🔁 Redirecționare în funcție de gradul din baza de date
setTimeout(() => {
  switch (data.grade) {
    case "Admin / IT&CopyWrite":
      navigate("/dashboard/adminit");
      break;
    case "Maths Teacher":
      navigate("/dashboard/adminmath");
      break;
    case "Forestry Teacher":
      navigate("/dashboard/adminnature");
      break;
    default:
      navigate("/dashboard");
      break;
  }
}, 1000);

    } catch (error) {
      console.error("Eroare la autentificare:", error);
      setMessage("❌ Eroare de conexiune la server");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900">
      <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-md w-96">
        <h1 className="text-2xl font-bold mb-6 text-center text-blue-600 dark:text-blue-400">
          🔐 Login EduPlatform
        </h1>

        <form onSubmit={handleLogin} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700 dark:text-white"
            required
          />
          <input
            type="password"
            placeholder="Parola"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700 dark:text-white"
            required
          />
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Autentificare
          </button>
        </form>

        {message && (
          <p className="mt-4 text-center text-sm text-gray-700 dark:text-gray-300">
            {message}
          </p>
        )}
      </div>
    </div>
  );
}
