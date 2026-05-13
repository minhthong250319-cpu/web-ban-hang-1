"use client";
import { useEffect, useState } from "react";
import AdminTable from "@/components/admin/table/AdminTable";
import { getBanners, deleteBanner } from "@/services/bannerService";

export default function AdminBannersPage() {
  const [data, setData] = useState([]);

  const columns = [
    { key: "banner_id", label: "ID" },
    { key: "title", label: "Tiêu đề" },

    {
      key: "image_url",
      label: "Ảnh",
      render: (item) => (
        <img src={item.image_url} width={100} />
      )
    },

    { key: "link", label: "Link" },

    {
      key: "status",
      label: "Trạng thái",
      render: (item) => item.status ? "Hiển thị" : "Ẩn"
    },

    {
      key: "actions",
      label: "Hành động",
      render: (item) => (
        <button onClick={() => handleDelete(item.banner_id)}>
          Xóa
        </button>
      )
    }
  ];

  const fetchData = async () => {
    const res = await getBanners({ trash: 0 });
    setData(res.data || res);
  };

  useEffect(() => { fetchData(); }, []);

  const handleDelete = async (id) => {
    await deleteBanner(id);
    fetchData();
  };

  return (
    <div>
      <h1>Banners</h1>
      <AdminTable columns={columns} data={data} />
    </div>
  );
}