import { Link } from "react-router-dom";

export default function PostCard({ post }) {
  return (
    <article className="flex flex-col rounded-xl bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="mb-3 flex flex-wrap gap-2">
        {post.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-indigo-50 px-2 py-0.5 text-xs font-medium text-indigo-600"
          >
            #{tag}
          </span>
        ))}
      </div>

      <h3 className="font-condensed line-clamp-1 text-xl font-bold capitalize">
        {post.title}
      </h3>

      <p className="mt-2 line-clamp-3 flex-1 text-sm text-gray-600">
        {post.body}
      </p>

      <div className="mt-4 flex items-center justify-between border-t pt-3 text-sm text-gray-500">
        <span>👍 {post.reactions.likes}</span>
        <span>👎 {post.reactions.dislikes}</span>
        <span>👁 {post.views}</span>
      </div>

      <Link
        to={`/posts/${post.id}`}
        className="mt-4 text-sm font-medium text-indigo-600 hover:underline"
      >
        Read more →
      </Link>
    </article>
  );
}
