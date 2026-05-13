"use client";
import { useEffect, useState } from "react";
import AdminTable from "@/components/admin/table/AdminTable";
import { getCategories } from "@/services/categoryService";

export default function AdminCategoriesPage() {
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [keyword, setKeyword] = useState("");

  const columns = [
    { key: "cat_id", label: "ID" },
    { key: "cat_name", label: "Tên danh mục" },
    { key: "alias", label: "Slug" },
    { key: "parent_id", label: "Parent ID" },
    {
      key: "status",
      label: "Trạng thái",
      render: (item) => (item.status ? "Hiển thị" : "Ẩn"),
    },
  ];

  const fetchData = async () => {
  try {
    const res = await getCategories({
      trash: 0,
    });

    let result = res.data || res;

    // 🔥 filter
    if (keyword) {
      result = result.filter((item) =>
        item.cat_name
          ?.toLowerCase()
          .includes(keyword.toLowerCase())
      );
    }

    // 🔥 pagination frontend
    const start = (page - 1) * 10;
    const end = start + 10;

    setData(result.slice(start, end));
  } catch (err) {
    console.log(err);
  }
};

  useEffect(() => {
    fetchData();
  }, [keyword]);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Danh sách danh mục</h1>

      {/* 🔍 Search */}
      <input
        type="text"
        placeholder="Tìm danh mục..."
        value={keyword}
        onChange={(e) => {
          setKeyword(e.target.value);
          setPage(1);
        }}
        className="border p-2 mb-3"
      />

      <AdminTable
        columns={columns}
        data={data}
        setData={setData}
      />

      {/* Pagination */}
      <div style={{ marginTop: "10px" }}>
        <button onClick={() => setPage(page - 1)} disabled={page === 1}>
          Prev
        </button>
        <span style={{ margin: "0 10px" }}>Page {page}</span>
        <button onClick={() => setPage(page + 1)}>
          Next
        </button>
      </div>
    </div>
  );
}