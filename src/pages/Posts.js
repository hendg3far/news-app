import { Link, useSearchParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import { getPosts, searchPosts } from "../api/postsApi";
import PostCard from "../components/posts/PostCard";
import Pagination from "../components/posts/Pagination";
import Spinner from "../components/ui/Spinner";
import ErrorMessage from "../components/ui/ErrorMessage";

const LIMIT = 12;

export default function Posts() {
  const [searchParams, setSearchParams] = useSearchParams();

  const q = searchParams.get("q") || "";
  const page = Math.max(1, Number(searchParams.get("page")) || 1);
  const skip = (page - 1) * LIMIT;

  const { data, loading, error } = useFetch(
    () =>
      q
        ? searchPosts(q, { limit: LIMIT, skip })
        : getPosts({ limit: LIMIT, skip }),
    [q, page],
  );

  const handlePageChange = (newPage) => {
    setSearchParams(q ? { q, page: newPage } : { page: newPage });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div>
      <h1 className="font-condensed mb-2 text-3xl font-bold">
        {q ? `Results for "${q}"` : "Posts"}
      </h1>

      {q && data && (
        <p className="mb-6 text-sm text-gray-500">
          {data.total} post(s) found.{" "}
          <Link to="/posts" className="text-indigo-600 hover:underline">
            Clear search
          </Link>
        </p>
      )}

      {loading && <Spinner />}
      {error && <ErrorMessage message={error} />}

      {!loading && data && data.posts.length === 0 && (
        <p className="py-16 text-center text-gray-500">No posts found.</p>
      )}

      {!loading && data && data.posts.length > 0 && (
        <>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>

          <Pagination
            page={page}
            totalPages={Math.ceil(data.total / LIMIT)}
            onChange={handlePageChange}
          />
        </>
      )}
    </div>
  );
}
