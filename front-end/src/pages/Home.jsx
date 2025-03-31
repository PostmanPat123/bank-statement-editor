import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="h-screen flex flex-col items-center justify-center bg-gray-100">
      <h1 className="text-3xl font-bold mb-6">Bank Statement Editor</h1>
      <Link to="/dashboard" className="px-6 py-3 bg-blue-600 text-white rounded-lg">Go to Dashboard</Link>
    </div>
  );
}
