import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-900 p-4">
      <h1 className="text-6xl font-bold text-blue-600 dark:text-blue-400">
        404
      </h1>
      <p className="text-gray-700 dark:text-gray-300 mt-2 mb-6">
        Page not found
      </p>
      <Link
        to="/dashboard"
        className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md font-medium transition"
      >
        Go to Dashboard
      </Link>
    </div>
  );
}