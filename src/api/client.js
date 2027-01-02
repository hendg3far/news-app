import axios from "axios";

const client = axios.create({
  baseURL: "https://dummyjson.com",
  timeout: 10000,
});

client.interceptors.request.use(
  (res) => res,
  (err) => {
    err.message = err.response?.data?.message || err.message;
    return Promise.reject(err);
  },
);

export default client;
