"use client";
import { useEffect, useState } from "react";
import AdminTable from "@/components/admin/table/AdminTable";
import { getOrders } from "@/services/orderService";

export default function AdminOrdersPage() {
  const [data, setData] = useState([]);
  const [allData, setAllData] = useState([]); // 🔥 giữ full data
  const [page, setPage] = useState(1);
  const [keyword, setKeyword] = useState("");

  const LIMIT = 10;

  const columns = [
    { key: "order_id", label: "ID" },
    { key: "customer_name", label: "Khách hàng" },
    { key: "phone", label: "SĐT" },
    { key: "email", label: "Email" },
    {
      key: "total",
      label: "Tổng tiền",
      render: (item) =>
        item.total?.toLocaleString("vi-VN") + "₫",
    },
    {
      key: "status",
      label: "Trạng thái",
      render: (item) => {
        switch (item.status) {
          case 0:
            return "Chờ xử lý";
          case 1:
            return "Đã xác nhận";
          case 2:
            return "Đang giao";
          case 3:
            return "Hoàn thành";
          default:
            return "Đã hủy";
        }
      },
    },
    {
      key: "created_at",
      label: "Ngày tạo",
      render: (item) =>
        new Date(item.created_at).toLocaleString("vi-VN"),
    },
  ];

  const fetchData = async () => {
    try {
      const res = await getOrders({
        trash: 0,
      });
      console.log("API RES:", res);
      const result = res.data || res;
      setAllData(result);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // 🔥 FILTER + PAGINATION FRONTEND
  useEffect(() => {
    let filtered = allData;

    if (keyword) {
      filtered = filtered.filter((item) =>
        item.customer_name?.toLowerCase().includes(keyword.toLowerCase()) ||
        item.phone?.includes(keyword) ||
        item.email?.toLowerCase().includes(keyword.toLowerCase())
      );
    }

    const start = (page - 1) * LIMIT;
    const end = start + LIMIT;

    setData(filtered.slice(start, end));
  }, [keyword, page, allData]);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Quản lý đơn hàng</h1>

      {/* 🔍 SEARCH */}
      <input
        type="text"
        placeholder="Tìm theo tên, SĐT, email..."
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

      {/* PAGINATION */}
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