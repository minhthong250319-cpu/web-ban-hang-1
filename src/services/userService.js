import axiosInstance from "@/lib/axiosInstance";

export const getUsers = (params = {}) =>
  axiosInstance.get("/users", { params }).then(res => res.data);

export const createUser = (data) =>
  axiosInstance.post("/users", data).then(res => res.data);

export const updateUser = (id, data) =>
  axiosInstance.put(`/users/${id}`, data).then(res => res.data);

export const deleteUser = (id) =>
  axiosInstance.delete(`/users/${id}`).then(res => res.data);