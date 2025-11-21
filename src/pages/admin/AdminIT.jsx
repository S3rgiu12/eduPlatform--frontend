import { useState } from "react";
import { motion } from "framer-motion";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

export default function AdminIT() {
  const [showLessons, setShowLessons] = useState(false);

  const dataUsers = [
    { name: "Lun", users: 10 },
    { name: "Mar", users: 22 },
    { name: "Mie", users: 35 },
    { name: "Joi", users: 30 },
    { name: "Vin", users: 45 },
    { name: "Sam", users: 20 },
    { name: "Dum", users: 15 },
  ];

  const dataCourses = [
    { name: "React", students: 40 },
    { name: "Node.js", students: 28 },
    { name: "AI", students: 50 },
    { name: "SEO", students: 19 },
  ];

  return (
    <div className="p-8 text-gray-800 dark:text-gray-100">
      <motion.h1
        className="text-3xl font-extrabold mb-6 flex items-center gap-3"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        👨‍💻 Admin IT – <span className="text-blue-600 dark:text-blue-400">SergiuDES</span>
      </motion.h1>

      {/* Bara de acțiuni */}
      <div className="flex flex-wrap gap-4 mb-10">
        <button
          onClick={() => setShowLessons(!showLessons)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-medium transition"
        >
          ➕ Adaugă Lecție
        </button>

        <button className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg font-medium transition">
          📊 Statistici
        </button>

        <button className="bg-gray-800 hover:bg-gray-900 text-white px-5 py-2 rounded-lg font-medium transition">
          ⚙️ Setări Curs
        </button>

        <button
          onClick={() => {
            localStorage.removeItem("token");
            window.location.href = "/";
          }}
          className="ml-auto bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg font-medium transition"
        >
          🚪 Logout
        </button>
      </div>

      {/* Curs activ */}
      <div className="bg-white dark:bg-gray-800 shadow-md rounded-xl p-6 mb-8 border border-gray-200 dark:border-gray-700">
        <h2 className="text-x1 font-semibold mb-2">📘 Curs activ:</h2>
        <p>
          <strong>AI Web Dev (React + OpenAI)</strong> — curs destinat
          dezvoltatorilor care combină web development cu inteligența artificială.
        </p>
      </div>

      {/* Grafice */}
      <div className="grid md:grid-cols-2 gap-8 mb-8">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow border dark:border-gray-700">
          <h3 className="text-lg font-semibold mb-3">📈 Utilizatori activi pe zile</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={dataUsers}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ccc" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="users" stroke="#2563eb" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow border dark:border-gray-700">
          <h3 className="text-lg font-semibold mb-3">📊 Înscrieri pe curs</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={dataCourses}>
              <XAxis dataKey="name" stroke="#e5e7eb" /> 
              <YAxis stroke="#e5e7eb" />
              <CartesianGrid strokeDasharray="3 3" stroke="#4b5563" /> 
             <Tooltip
     contentStyle={{ backgroundColor: "#1f2937", border: "1px solid #4b5563", color: "#fff" }}
   />

              <Bar dataKey="students" fill="#16a34a" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Lecții */}
      {showLessons && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-gray-50 dark:bg-gray-900 border dark:border-gray-700 rounded-xl p-6"
        >
          <h3 className="text-lg font-semibold mb-4">📂 Lecții recente</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {["Introducere în React", "Componente & Props", "Integrare OpenAI API"].map(
              (lesson, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.03 }}
                  className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700"
                >
                  <h4 className="font-bold mb-2 text-blue-600 dark:text-blue-400">
                    {lesson}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Lecție tehnică interactivă cu exemple și cod live.
                  </p>
                  <button className="mt-3 bg-blue-500 hover:bg-blue-600 text-white text-sm px-3 py-1 rounded-md transition">
                    Editează
                  </button>
                </motion.div>
              )
            )}
          </div>
        </motion.div>
      )}
    </div>
  );
}


