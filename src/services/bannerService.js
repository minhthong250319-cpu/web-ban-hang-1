import axiosInstance from "@/lib/axiosInstance";

export const getBanners = (params = {}) =>
  axiosInstance.get("/banners", { params }).then(res => res.data);

export const createBanner = (data) =>
  axiosInstance.post("/banners", data).then(res => res.data);

export const updateBanner = (id, data) =>
  axiosInstance.put(`/banners/${id}`, data).then(res => res.data);

export const deleteBanner = (id) =>
  axiosInstance.delete(`/banners/${id}`).then(res => res.data);