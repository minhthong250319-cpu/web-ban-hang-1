import axiosInstance from "@/lib/axiosInstance";

export const getPages = async () => {
  const res = await axiosInstance.get("http://localhost:5000/api/pages", {
    params: { status: 1, trash: 0 } // chỉ lấy bài viết đang hiển thị
  });
  return res.data;
};

export const getPageById = async (id) => {
  const res = await axiosInstance.get(`http://localhost:5000/api/pages/${id}`);
  return res.data;
};