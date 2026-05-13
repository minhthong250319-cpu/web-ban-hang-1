"use client";
import { useEffect, useState } from "react";
import AdminTable from "@/components/admin/table/AdminTable";
import { getProducts } from "@/services/productService";

export default function AdminProductsPage() {
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [keyword, setKeyword] = useState("");

  const columns = [
    { key: "product_id", label: "ID" },
    { key: "product_name", label: "Tên sản phẩm" },
    {
      key: "price",
      label: "Giá",
      render: (item) =>
        item.price?.toLocaleString("vi-VN") + "₫",
    },
  ];

  const fetchData = async () => {
    try {
      const res = await getProducts({
        page,
        limit: 10,
        name : keyword, // 🔥 search
      });

      setData(res.data || res);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchData();
  }, [page, keyword]); // 🔥

  return (
    <div style={{ padding: "20px" }}>
      <h1>Danh sách sản phẩm Admin</h1>

      <input
        type="text"
        placeholder="Tìm sản phẩm..."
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