import axiosInstance from "@/lib/axiosInstance";

export const getPosts = (params = {}) =>
  axiosInstance.get("/posts", { params }).then(res => res.data);

export const createPost = (data) =>
  axiosInstance.post("/posts", data).then(res => res.data);

export const updatePost = (id, data) =>
  axiosInstance.put(`/posts/${id}`, data).then(res => res.data);

export const deletePost = (id) =>
  axiosInstance.delete(`/posts/${id}`).then(res => res.data);