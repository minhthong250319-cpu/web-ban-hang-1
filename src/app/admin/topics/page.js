"use client";
import { useEffect, useState } from "react";
import AdminTable from "@/components/admin/table/AdminTable";
import { getTopics, deleteTopic } from "@/services/topicService";

export default function AdminTopicsPage() {
  const [data, setData] = useState([]);
  const [keyword, setKeyword] = useState("");

  const columns = [
    { key: "topic_id", label: "ID" },
    { key: "name", label: "Tên topic" },
    { key: "description", label: "Mô tả" },

    {
      key: "status",
      label: "Trạng thái",
      render: (item) => item.status ? "Hiển thị" : "Ẩn"
    },

    {
      key: "actions",
      label: "Hành động",
      render: (item) => (
        <button onClick={() => handleDelete(item.topic_id)}>
          Xóa
        </button>
      )
    }
  ];

  const fetchData = async () => {
    const res = await getTopics({ trash: 0 });
    setData(res.data || res);
  };

  useEffect(() => { fetchData(); }, []);

  const filteredData = data.filter(item =>
    item.name?.toLowerCase().includes(keyword.toLowerCase())
  );

  const handleDelete = async (id) => {
    await deleteTopic(id);
    fetchData();
  };

  return (
    <div>
      <h1>Topics</h1>
      <input
        placeholder="Search..."
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
      />
      <AdminTable columns={columns} data={filteredData} />
    </div>
  );
}