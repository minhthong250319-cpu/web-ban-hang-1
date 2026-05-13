import axiosInstance from "@/lib/axiosInstance";

// lấy danh sách
export const getProducts = async (params = {}) => {
  const res = await axiosInstance.get("/products", { params });
  return res.data;
};

// chi tiết
export const getProductById = async (id) => {
  const res = await axiosInstance.get(`/products/${id}`);
  return res.data;
};

// thêm
export const createProduct = async (data) => {
  const res = await axiosInstance.post("/products", data);
  return res.data;
};

// cập nhật
export const updateProduct = async (id, data) => {
  const res = await axiosInstance.put(`/products/${id}`, data);
  return res.data;
};

// xóa
export const deleteProduct = async (id) => {
  const res = await axiosInstance.delete(`/products/${id}`);
  return res.data;
};

// sản phẩm mới
export const getNewProducts = async (limit = 10) => {
  const res = await axiosInstance.get("/products/new", {
    params: { limit }
  });
  return res.data;
};

// bán chạy
export const getBestSellerProducts = async (limit = 5) => {
  const res = await axiosInstance.get("/products/best-seller", {
    params: { limit }
  });
  return res.data;
};

// liên quan
export const getRelatedProducts = async (id, limit = 5) => {
  const res = await axiosInstance.get(`/products/${id}/related`, {
    params: { limit }
  });
  return res.data;
};