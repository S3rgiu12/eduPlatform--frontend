export default function Dashboard() {
  const stats = [
    { label: "Total Students", value: "120" },
    { label: "Active Courses", value: "8" },
    { label: "Completed Lessons", value: "340" },
    { label: "Pending Tasks", value: "12" },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map((item, idx) => (
          <div key={idx} className="bg-white p-6 rounded-lg shadow text-center">
            <p className="text-gray-500 text-sm">{item.label}</p>
            <h2 className="text-2xl font-bold text-blue-600">{item.value}</h2>
          </div>
        ))}
      </div>

      <div className="mt-10 bg-white shadow p-6 rounded-lg">
        <h2 className="text-xl font-semibold mb-4">Welcome back 👋</h2>
        <p>Here you can manage your students, lessons and view progress.</p>
      </div>
    </div>
  );
}

