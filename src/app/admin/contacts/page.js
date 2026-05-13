"use client";
import { useEffect, useState } from "react";
import AdminTable from "@/components/admin/table/AdminTable";
import {
  getContacts,
  deleteContact,
  updateContactStatus
} from "@/services/contactService";

export default function AdminContactsPage() {
  const [data, setData] = useState([]);
  const [keyword, setKeyword] = useState("");

  const columns = [
    { key: "contact_id", label: "ID" },
    { key: "email", label: "Email" },
    { key: "title", label: "Tiêu đề" },

    {
      key: "content",
      label: "Nội dung",
      render: (item) =>
        item.content?.slice(0, 50) + "..."
    },

    {
      key: "status",
      label: "Trạng thái",
      render: (item) => (
        <select
          value={item.status}
          onChange={(e) =>
            handleUpdateStatus(item.contact_id, e.target.value)
          }
        >
          <option value={0}>Chưa đọc</option>
          <option value={1}>Đã đọc</option>
        </select>
      )
    },

    {
      key: "actions",
      label: "Hành động",
      render: (item) => (
        <button
          onClick={() => handleDelete(item.contact_id)}
          style={{ color: "red" }}
        >
          Xóa
        </button>
      )
    }
  ];

  const fetchData = async () => {
    try {
      const res = await getContacts({ trash: 0 });
      setData(res.data || res);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // 🔍 search frontend
  const filteredData = data.filter((item) =>
    item.email?.toLowerCase().includes(keyword.toLowerCase()) ||
    item.title?.toLowerCase().includes(keyword.toLowerCase())
  );

  const handleDelete = async (id) => {
    if (!confirm("Xóa contact này?")) return;
    try {
      await deleteContact(id);
      fetchData();
    } catch (err) {
      console.log(err);
    }
  };

  const handleUpdateStatus = async (id, status) => {
    try {
      await updateContactStatus(id, status);
      fetchData();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Quản lý Contact</h1>

      {/* 🔍 search */}
      <input
        type="text"
        placeholder="Tìm email hoặc tiêu đề..."
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        className="border p-2 mb-3"
      />

      <AdminTable
        columns={columns}
        data={filteredData}
        setData={setData}
      />
    </div>
  );
}