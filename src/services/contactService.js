import axiosInstance from "@/lib/axiosInstance";

// 📌 danh sách
export const getContacts = async (params = {}) => {
  const res = await axiosInstance.get("/contacts", { params });
  return res.data;
};

// 📌 xóa (trash)
export const deleteContact = async (id) => {
  const res = await axiosInstance.delete(`/contacts/${id}`);
  return res.data;
};

// 📌 cập nhật status (đã đọc / chưa đọc)
export const updateContactStatus = async (id, status) => {
  const res = await axiosInstance.put(`/contacts/${id}`, { status });
  return res.data;
};
// 📌 tạo 
export const createContact = async (data) => {
  try {
    const res = await axiosInstance.post("/contacts", data);
    return res.data;
  } catch (err) {
    // hiển thị message từ server nếu có
    throw err.response?.data || { message: err.message };
  }
};