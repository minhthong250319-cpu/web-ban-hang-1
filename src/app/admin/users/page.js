"use client";
import { useEffect, useState } from "react";
import AdminTable from "@/components/admin/table/AdminTable";
import { getUsers, deleteUser } from "@/services/userService";

export default function AdminUsersPage() {
  const [data, setData] = useState([]);

  const columns = [
    { key: "user_id", label: "ID" },
    { key: "username", label: "Username" },
    { key: "fullname", label: "Họ tên" },
    { key: "email", label: "Email" },

    {
      key: "user_type",
      label: "Role",
      render: (item) =>
        item.user_type === "admin" ? "Admin" : "User"
    },

    {
      key: "status",
      label: "Trạng thái",
      render: (item) =>
        item.status ? "Hoạt động" : "Khóa"
    },

    {
      key: "actions",
      label: "Hành động",
      render: (item) => (
        <button onClick={() => handleDelete(item.user_id)}>
          Xóa
        </button>
      )
    }
  ];

  const fetchData = async () => {
    const res = await getUsers({ trash: 0 });
    setData(res.data || res);
  };

  useEffect(() => { fetchData(); }, []);

  const handleDelete = async (id) => {
    await deleteUser(id);
    fetchData();
  };

  return (
    <div>
      <h1>Users</h1>
      <AdminTable columns={columns} data={data} />
    </div>
  );
}