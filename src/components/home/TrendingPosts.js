import { Link } from "react-router-dom";
import useFetch from "../../hooks/useFetch";
import { getTrendingPosts } from "../../api/postsApi";
import PostCard from "../posts/PostCard";
import Spinner from "../ui/Spinner";
import ErrorMessage from "../ui/ErrorMessage";

export default function TrendingPosts() {
  const { data, loading, error } = useFetch(() => getTrendingPosts(6));

  return (
    <section>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="font-condensed text-3xl font-bold">Trending posts</h2>
        <Link
          to="/posts"
          className="text-sm font-medium text-indigo-600 hover:underline"
        >
          View all →
        </Link>
      </div>

      {loading && <Spinner />}
      {error && <ErrorMessage message={error} />}

      {data && (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data.posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </section>
  );
}
