import { useNavigate, useParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import { getPostById } from "../api/postsApi";
import Spinner from "../components/ui/Spinner";
import ErrorMessage from "../components/ui/ErrorMessage";
import PostComments from "../components/posts/PostComments";

export default function PostDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data: post, loading, error } = useFetch(() => getPostById(id), [id]);

  if (loading) return <Spinner />;
  if (error) return <ErrorMessage message={error} />;
  if (!post) return null;

  return (
    <article className="mx-auto max-w-3xl rounded-xl bg-white p-8 shadow-sm">
      <button
        onClick={() => navigate(-1)}
        className="text-sm font-medium text-indigo-600 hover:underline"
      >
        ← Back
      </button>

      <div className="mt-4 flex flex-wrap gap-2">
        {post.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-indigo-50 px-2 py-0.5 text-xs font-medium text-indigo-600"
          >
            #{tag}
          </span>
        ))}
      </div>

      <h1 className="font-condensed mt-3 text-3xl font-bold capitalize sm:text-4xl">
        {post.title}
      </h1>

      <p className="mt-6 leading-relaxed text-gray-700">{post.body}</p>

      <div className="mt-8 flex flex-wrap gap-6 border-t pt-4 text-sm text-gray-500">
        <span>👍 {post.reactions.likes}</span>
        <span>👎 {post.reactions.dislikes}</span>
        <span>👁 {post.views} views</span>
        <span>✍️ User #{post.userId}</span>
      </div>

      <PostComments postId={post.id} />
    </article>
  );
}
