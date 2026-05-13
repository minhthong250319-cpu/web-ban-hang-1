import axiosInstance from "@/lib/axiosInstance";

export const getTopics = (params = {}) =>
  axiosInstance.get("/topics", { params }).then(res => res.data);

export const createTopic = (data) =>
  axiosInstance.post("/topics", data).then(res => res.data);

export const updateTopic = (id, data) =>
  axiosInstance.put(`/topics/${id}`, data).then(res => res.data);

export const deleteTopic = (id) =>
  axiosInstance.delete(`/topics/${id}`).then(res => res.data);