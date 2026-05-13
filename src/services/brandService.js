import axiosInstance from "@/lib/axiosInstance";

// 📌 Lấy danh sách brand
export const getBrands = async (params = {}) => {
  const res = await axiosInstance.get("/brands", { params });
  return res.data;
};

// 📌 Lấy chi tiết brand
export const getBrandById = async (id) => {
  const res = await axiosInstance.get(`/brands/${id}`);
  return res.data;
};

// 🔥 THÊM MỚI
export const createBrand = async (data) => {
  const res = await axiosInstance.post("/brands", data);
  return res.data;
};

// 🔥 UPDATE
export const updateBrand = async (id, data) => {
  const res = await axiosInstance.put(`/brands/${id}`, data);
  return res.data;
};

// 🔥 DELETE (cái bạn đang thiếu)
export const deleteBrand = async (id) => {
  const res = await axiosInstance.delete(`/brands/${id}`);
  return res.data;
};