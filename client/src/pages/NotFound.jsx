
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="py-20 text-center">
      <h1 className="text-6xl font-extrabold text-blue-600">404</h1>
      <h2 className="mt-4 text-2xl font-bold">Page not found</h2>
      <Link to="/" className="mt-6 inline-block text-blue-600 underline">
        Return home
      </Link>
    </div>
  );
}