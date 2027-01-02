import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center bg-indigo-600 px-6 text-center text-white">
      <h1 className="font-condensed text-8xl font-bold sm:text-9xl">404</h1>
      <p className="mt-4 text-xl font-medium">Page not found</p>
      <p className="mt-2 max-w-md text-indigo-100">
        The page you are looking for doesn't exist or has been moved.
      </p>
      <Link
        to="/"
        className="mt-8 rounded-md bg-white px-6 py-3 font-medium text-indigo-600 transition hover:bg-indigo-50"
      >
        Back to Home
      </Link>
    </section>
  );
}
