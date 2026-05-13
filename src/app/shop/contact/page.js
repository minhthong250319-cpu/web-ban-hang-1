"use client";
import { useState } from "react";
import { createContact } from "@/services/contactService";
import { validateContact } from "@/utils/validators";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    title: "",
    content: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);
  setSuccess("");

  // Validate form
  const errors = validateContact(form);
  if (Object.keys(errors).length > 0) {
    setSuccess(Object.values(errors).join(", "));
    setLoading(false);
    return;
  }

  // Thêm status mặc định = 0 trước khi gửi
  const payload = { ...form, status: 0 };

  try {
    await createContact(payload);
    setSuccess("Gửi liên hệ thành công! Chúng tôi sẽ phản hồi sớm.");
    setForm({ name: "", email: "", title: "", content: "" });
  } catch (err) {
    console.log("Server error:", err);
    setSuccess(err.message || "Gửi liên hệ thất bại, vui lòng thử lại.");
  }

  setLoading(false);
};

  return (
    <div className="p-6 bg-gray-100 min-h-screen flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-md p-8 w-full max-w-lg">
        <h1 className="text-3xl font-bold mb-6 text-center">Liên hệ với chúng tôi</h1>

        {success && (
          <p className="mb-4 text-center text-green-600 font-semibold">{success}</p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Họ và tên"
            value={form.name}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="text"
            name="title"
            placeholder="Tiêu đề"
            value={form.title}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <textarea
            name="content"
            placeholder="Nội dung"
            value={form.content}
            onChange={handleChange}
            required
            rows={5}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          ></textarea>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
          >
            {loading ? "Đang gửi..." : "Gửi liên hệ"}
          </button>
        </form>
      </div>
    </div>
  );
}