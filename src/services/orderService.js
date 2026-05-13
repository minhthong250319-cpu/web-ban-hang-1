import axiosInstance from "@/lib/axiosInstance";

// danh sách
export const getOrders = async (params = {}) => {
  const res = await axiosInstance.get("/orders", { params });
  return res.data;
};

// chi tiết
export const getOrderById = async (id) => {
  const res = await axiosInstance.get(`/orders/${id}`);
  return res.data;
};

// tạo
export const createOrder = async (data) => {
  const res = await axiosInstance.post("/orders", data);
  return res.data;
};

// update status
export const updateOrderStatus = async (id, status) => {
  const res = await axiosInstance.put(`/orders/${id}/status`, { status });
  return res.data;
};

// xóa
export const deleteOrder = async (id) => {
  const res = await axiosInstance.delete(`/orders/${id}`);
  return res.data;
};