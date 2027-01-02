import useFetch from "../../hooks/useFetch";
import { getPostComments } from "../../api/postsApi";
import Spinner from "../ui/Spinner";
import ErrorMessage from "../ui/ErrorMessage";

export default function PostComments({ postId }) {
  const { data, loading, error } = useFetch(
    () => getPostComments(postId),
    [postId],
  );

  if (loading) return <Spinner />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <section className="mt-8 border-t pt-6">
      <h2 className="font-condensed text-2xl font-bold">
        Comments ({data.total})
      </h2>

      {data.comments.length === 0 ? (
        <p className="mt-4 text-gray-500">No comments yet.</p>
      ) : (
        <ul className="mt-4 flex flex-col gap-4">
          {data.comments.map((c) => (
            <li key={c.id} className="rounded-lg bg-gray-50 p-4">
              <p className="text-sm font-medium text-indigo-600">
                {c.user.fullName}
                <span className="ml-1 text-gray-400">@{c.user.username}</span>
              </p>
              <p className="mt-1 text-gray-700">{c.body}</p>
              <p className="mt-2 text-xs text-gray-500">👍 {c.likes}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
