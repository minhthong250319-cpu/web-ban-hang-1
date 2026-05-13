import axiosInstance from "@/lib/axiosInstance";

// danh sách
export const getCategories = async (params = {}) => {
  const res = await axiosInstance.get("/categories", { params });
  return res.data;
};

// chi tiết
export const getCategoryById = async (id) => {
  const res = await axiosInstance.get(`/categories/${id}`);
  return res.data;
};

// thêm
export const createCategory = async (data) => {
  const res = await axiosInstance.post("/categories", data);
  return res.data;
};

// cập nhật
export const updateCategory = async (id, data) => {
  const res = await axiosInstance.put(`/categories/${id}`, data);
  return res.data;
};

// xóa
export const deleteCategory = async (id) => {
  const res = await axiosInstance.delete(`/categories/${id}`);
  return res.data;
};