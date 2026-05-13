"use client";
import { useEffect, useState } from "react";
import AdminTable from "@/components/admin/table/AdminTable";
import {
  getPosts,
  deletePost
} from "@/services/postService";

export default function AdminPostsPage() {
  const [data, setData] = useState([]);
  const [keyword, setKeyword] = useState("");

  const columns = [
    { key: "post_id", label: "ID" },
    { key: "title", label: "Tiêu đề" },

    {
      key: "status",
      label: "Trạng thái",
      render: (item) =>
        item.status === 1 ? "Hiển thị" : "Ẩn"
    },

    {
      key: "actions",
      label: "Hành động",
      render: (item) => (
        <button
          onClick={() => handleDelete(item.post_id)}
          style={{ color: "red" }}
        >
          Xóa
        </button>
      )
    }
  ];

  const fetchData = async () => {
    const res = await getPosts({ trash: 0 });
    setData(res.data || res);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const filteredData = data.filter((item) =>
    item.title?.toLowerCase().includes(keyword.toLowerCase())
  );

  const handleDelete = async (id) => {
    await deletePost(id);
    fetchData();
  };

  return (
    <div>
      <h1>Posts</h1>

      <input
        placeholder="Search..."
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
      />

      <AdminTable columns={columns} data={filteredData} />
    </div>
  );
}