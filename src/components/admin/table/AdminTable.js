"use client";
import Table from "@/components/common/Table";
import Link from "next/link";
import { deleteProduct } from "@/services/productService";

export default function AdminTable({ columns = [], data = [], setData }) {
  const cols = [
    ...columns,
    { key: "action", label: "Hành động" },
  ];

  const handleDelete = async (id) => {
    const ok = confirm("Bạn có chắc muốn xóa sản phẩm này?");
    if (!ok) return;

    try {
      await deleteProduct(id);

      alert("Xóa thành công!");

      // 🔥 XÓA NGAY TRÊN UI
      setData((prev) =>
        prev.filter((item) => (item.product_id || item.id) !== id)
      );

    } catch (err) {
      console.log(err);
      alert("Xóa thất bại!");
    }
  };

  const rows = data.map((item, index) => {
    const id = item.product_id || item.id || index;

    return {
      ...item,
      id,

      action: (
        <div className="flex gap-2">

          {/* 👁 XEM */}
          <Link href={`/admin/products/${id}`}>
            <button className="bg-gray-600 text-white px-2 py-1 rounded">
              Xem
            </button>
          </Link>

          {/* ✏️ SỬA */}
          <Link href={`/admin/products/edit/${id}`}>
            <button className="bg-blue-600 text-white px-2 py-1 rounded">
              Sửa
            </button>
          </Link>

          {/* 🗑 XÓA */}
          <button
            onClick={() => handleDelete(id)}
            className="bg-red-600 text-white px-2 py-1 rounded"
          >
            Xóa
          </button>

        </div>
      ),
    };
  });

  return (
    <div>
      {/* ➕ THÊM */}
      <div className="mb-3">
        <Link href="/admin/products/create">
          <button className="bg-green-600 text-white px-3 py-1 rounded">
            + Thêm sản phẩm
          </button>
        </Link>
      </div>

      <Table columns={cols} data={rows} />
    </div>
  );
}