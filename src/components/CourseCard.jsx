export default function CourseCard({ title, description, progress }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 w-80">
      <h3 className="font-bold text-lg text-green-700">{title}</h3>
      <p className="text-gray-600 mt-2">{description}</p>
      <div className="mt-4 bg-gray-200 rounded-full h-3">
        <div className="bg-green-600 h-3 rounded-full" style={{ width: `${progress}%` }}></div>
      </div>
    </div>
  );
}
