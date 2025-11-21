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

export default function AdminMath() {
  const [showLessons, setShowLessons] = useState(false);
  const [showExercises, setShowExercises] = useState(false);
  const [showTests, setShowTests] = useState(false);

  const [exerciseImage, setExerciseImage] = useState(null);
  const [testImage, setTestImage] = useState(null);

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
    { name: "Matematică inteligentă", students: 50 },
  ];

  return (
    <div className="p-8 text-gray-800 dark:text-gray-100">

      {/* TITLU */}
      <motion.h1
        className="text-3xl font-extrabold mb-6 flex items-center gap-3"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        📐 Admin Matematică –{" "}
        <span className="text-blue-600 dark:text-blue-400">Prof. Geanina</span>
      </motion.h1>

      {/* BARA DE ACTIUNI */}
      <div className="flex flex-wrap gap-4 mb-10">
        <button
          onClick={() => {
            setShowLessons(!showLessons);
            setShowExercises(false);
            setShowTests(false);
          }}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-medium transition"
        >
          ➕ Adaugă Lecție
        </button>

        <button
          onClick={() => {
            setShowExercises(!showExercises);
            setShowLessons(false);
            setShowTests(false);
          }}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-medium transition"
        >
          ➕ Adaugă Exercițiu
        </button>

        <button
          onClick={() => {
            setShowTests(!showTests);
            setShowLessons(false);
            setShowExercises(false);
          }}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-medium transition"
        >
          ➕ Generează Test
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

      {/* CURS ACTIV */}
      <div className="bg-white dark:bg-gray-800 shadow-md rounded-xl p-6 mb-8 border border-gray-200 dark:border-gray-700">
        <h2 className="text-xl font-semibold mb-2">📘 Curs activ:</h2>
        <p>
          <strong>Matematică inteligentă pentru Evaluarea Națională</strong> — Metodă vizuală & logică pentru înțelegere, nu memorare.
        </p>
      </div>

      {/* GRAFICE */}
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
              <XAxis dataKey="name" />
              <YAxis />
              <CartesianGrid strokeDasharray="3 3" />
              <Tooltip />
              <Bar dataKey="students" fill="#22c55e" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* --- SECTIUNE LECTII --- */}
      {showLessons && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gray-50 dark:bg-gray-900 border dark:border-gray-700 rounded-xl p-6 mb-8"
        >
          <h3 className="text-lg font-semibold mb-4">📂 Lecții recente</h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              "Introducere în Algebra Inteligentă (clasa a 6-a)",
              "Introducere în Geometrie Inteligentă (clasa a 6-a)",
              "Pregătire pentru examen (clasa a 8-a)",
            ].map((lesson, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.03 }}
                className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700"
              >
                <h4 className="font-bold mb-2 text-blue-600 dark:text-blue-400">
                  {lesson}
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Lecție interactivă cu exemple practice.
                </p>
                <button className="mt-3 bg-blue-500 hover:bg-blue-600 text-white text-sm px-3 py-1 rounded-md transition">
                  Editează
                </button>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* --- SECTIUNE ADAUGA EXERCITIU --- */}
      {showExercises && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-xl p-6 mb-8"
        >
          <h3 className="text-lg font-semibold mb-4">➕ Adaugă Exercițiu</h3>

          <div className="grid gap-4">
            <input
              type="text"
              placeholder="Titlu exercițiu"
              className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 outline-none"
            />

            <textarea
              placeholder="Descriere exercițiu..."
              className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 outline-none"
            />

            <div>
              <label className="font-medium mb-2 block">Încarcă poză exercițiu:</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setExerciseImage(URL.createObjectURL(e.target.files[0]))}
                className="p-2 bg-gray-100 dark:bg-gray-700 rounded-lg"
              />

              {exerciseImage && (
                <img
                  src={exerciseImage}
                  alt="preview"
                  className="mt-4 w-48 rounded-lg border"
                />
              )}
            </div>

            <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg">
              ✔️ Salvează Exercițiul
            </button>
          </div>
        </motion.div>
      )}

      {/* --- SECTIUNE GENERARE TEST --- */}
      {showTests && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-xl p-6 mb-8"
        >
          <h3 className="text-lg font-semibold mb-4">📝 Generează Test</h3>

          <div className="grid gap-4">
            <input
              type="text"
              placeholder="Titlu test"
              className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 outline-none"
            />

            <input
              type="number"
              placeholder="Număr întrebări"
              className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 outline-none"
            />

            <div>
              <label className="font-medium mb-2 block">Încarcă poză test:</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setTestImage(URL.createObjectURL(e.target.files[0]))}
                className="p-2 bg-gray-100 dark:bg-gray-700 rounded-lg"
              />

              {testImage && (
                <img
                  src={testImage}
                  className="mt-4 w-48 rounded-lg border"
                />
              )}
            </div>

            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg">
              🚀 Generează Testul
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}

