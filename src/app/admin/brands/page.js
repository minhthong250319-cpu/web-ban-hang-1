"use client";
import { useEffect, useState } from "react";
import AdminTable from "@/components/admin/table/AdminTable";
import {
  getBrands,
  deleteBrand
} from "@/services/brandService";

export default function AdminBrandsPage() {
  const [data, setData] = useState([]);
  const [keyword, setKeyword] = useState("");

  const columns = [
    { key: "brand_id", label: "ID" },
    { key: "brand_name", label: "Tên thương hiệu" },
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
          onClick={() => handleDelete(item.brand_id)}
          style={{ color: "red" }}
        >
          Xóa
        </button>
      )
    }
  ];

  const fetchData = async () => {
    try {
      const res = await getBrands({ trash: 0 });
      setData(res.data || res);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // 🔥 search frontend
  const filteredData = data.filter((item) =>
    item.brand_name
      ?.toLowerCase()
      .includes(keyword.toLowerCase())
  );

  const handleDelete = async (id) => {
    if (!confirm("Xóa brand này?")) return;
    try {
      await deleteBrand(id);
      fetchData();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Quản lý Brand</h1>

      {/* 🔍 Search */}
      <input
        type="text"
        placeholder="Tìm brand..."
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