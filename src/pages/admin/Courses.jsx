import { useState } from "react";

export default function Courses() {
  const [courses] = useState([
    {
      id: 1,
      title: "Matematică inteligentă pentru Evaluarea Națională — Metodă vizuală & logică pentru înțelegere, nu memorare",
      description: "Matematica este o materie mai simplă și mai plăcută dacă este susținută de un mentor care încurajează învățarea eficientă și logică.",
      students: 48,
      tag: "Matematică",
      level: "Începător",
      progress: 40
    },
    {
      id: 2,
      title: "Management forestier sustenabil ",
      description: "Explorăm împreună atât managementul forestier, cât și legislația și practicile moderne pentru un viitor mai verde!",
      students: 32,
      tag: "Natură",
      level: "Începător",
      progress: 0
    },
    {
      id: 3,
      title: "AI Web Dev (React + OpenAI)",
      description: "Rolul esențial al AI în viața de Web Developer.",
      students: 75,
      tag: "IT",
      level: "Începător",
      progress: 65
    },
  ]);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">📚 Cursurile tale</h1>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700 transition">
          + Creează curs
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course) => (
          <div
            key={course.id}
            className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow hover:shadow-xl transition cursor-pointer border dark:border-gray-700"
          >
            {/* Tag */}
            <span className="inline-block text-xs font-semibold mb-2 px-2 py-1 bg-green-100 text-green-600 rounded-full dark:bg-green-900 dark:text-green-300">
              {course.tag}
            </span>

            <h2 className="text-lg font-bold mb-2 dark:text-white">{course.title}</h2>
            <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
              {course.description}
            </p>

            {/* Level */}
            <p className="text-xs text-blue-600 dark:text-blue-400 font-semibold mb-3">
              Nivel: {course.level}
            </p>

            {/* Progress Bar */}
            <div className="w-full bg-gray-300 dark:bg-gray-700 rounded-full h-2 mb-3">
              <div
                className="bg-blue-600 h-2 rounded-full transition"
                style={{ width: `${course.progress}%` }}
              ></div>
            </div>

            <div className="flex justify-between text-sm text-gray-600 dark:text-gray-300">
              <span>👥 {course.students} elevi</span>
              <button className="text-blue-600 dark:text-blue-400 hover:underline">Continuă →</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

