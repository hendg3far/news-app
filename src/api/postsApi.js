import client from "./client";

export const getPosts = async ({ limit = 12, skip = 0 } = {}) => {
  const { data } = await client.get("/posts", { params: { limit, skip } });
  return data;
};

export const getTrendingPosts = async (limit = 3) => {
  const { data } = await client.get("/posts", {
    params: { sortBy: "views", order: "desc", limit },
  });
  return data;
};

export const searchPosts = async (q, { limit = 12, skip = 0 } = {}) => {
  const { data } = await client.get("/posts/search", {
    params: { q, limit, skip },
  });
  return data;
};

export const getPostById = async (id) => {
  const { data } = await client.get(`/posts/${id}`);
  return data;
};

export const getPostComments = async (postId) => {
  const { data } = await client.get(`/comments/post/${postId}`);
  return data;
};
