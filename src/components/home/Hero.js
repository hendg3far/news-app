import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Hero() {
  const [term, setTerm] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const q = term.trim();
    if (!q) return;
    navigate(`/posts?q=${encodeURIComponent(q)}`);
  };

  return (
    <section className="rounded-2xl bg-indigo-600 px-6 py-20 text-center text-white">
      <h1 className="font-condensed text-4xl font-bold sm:text-6xl">
        Read. Discover. Share.
      </h1>
      <p className="mx-auto mt-4 max-w-xl text-lg text-indigo-100">
        Live posts fetched from the DummyJSON API.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row"
      >
        <input
          type="search"
          value={term}
          onChange={(e) => setTerm(e.target.value)}
          placeholder="Search by keyword (e.g. love)"
          className="flex-1 rounded-md px-4 py-3 text-gray-800 outline-none focus:ring-2 focus:ring-indigo-300"
        />
        <button
          type="submit"
          className="rounded-md bg-white px-6 py-3 font-medium text-indigo-600 transition hover:bg-indigo-50"
        >
          Search
        </button>
      </form>

      <Link
        to="/posts"
        className="mt-4 inline-block text-sm text-indigo-100 underline hover:text-white"
      >
        or browse all posts
      </Link>
    </section>
  );
}
