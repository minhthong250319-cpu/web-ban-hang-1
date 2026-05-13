"use client";

import { useContext, useState } from "react";
import { CartContext } from "@/context/CartProvider";
import { createOrder } from "@/services/orderService";
import { useRouter } from "next/navigation";
import { AuthContext } from "@/context/AuthProvider";

export default function CheckoutPage() {
  const { cart, clearCart } = useContext(CartContext);

  const [form, setForm] = useState({
    fullname: "",
    phone: "",
    address: "",
    email: "",
    note: "",
  });
  const router = useRouter();
  const { user } = useContext(AuthContext);

  const [loading, setLoading] = useState(false);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
  if (!form.fullname || !form.phone || !form.address || !form.email) {
    alert("Vui lòng nhập Họ tên, SĐT, Địa chỉ và Email!");
    return;
  }

  setLoading(true);

  try {
    const payload = {
    order: {
      user_id: user?.user_id || user?.id || null,
      customer_name: form.fullname,
      address: form.address,
      phone: form.phone,
      email: form.email,
      total: Number(total),
      note: form.note || "",
      status: 0,
    },

    details: cart.map((item) => ({
      product_id: item.product_id,
      product_name: item.product_name,
      product_image: item.image, // 🔥 nhớ field này
      price: Number(item.price),
      quantity: Number(item.quantity),
    })),
  };

  console.log("SEND ORDER:", payload);

  await createOrder(payload);

  alert("🎉 Đặt hàng thành công!");

  clearCart();

  // 🔥 QUAY VỀ CART
  router.push("/shop/cart");

  setForm({
    fullname: "",
    phone: "",
    address: "",
    email: "",
    note: "",
  });

  } catch (err) {
    console.log("Order error:", err);
    alert("Lỗi server!");
  } finally {
    setLoading(false);
  }
};

  if (!cart.length) return <p className="p-6">Giỏ hàng trống</p>;

  return (
    <div className="p-8 bg-gray-100 min-h-screen grid grid-cols-3 gap-6">
      {/* FORM */}
      <div className="col-span-2 bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-bold mb-4">Thông tin nhận hàng</h2>

        <input
          name="fullname"
          placeholder="Họ tên"
          value={form.fullname}
          onChange={handleChange}
          className="w-full border p-3 mb-3 rounded"
        />

        <input
          name="phone"
          placeholder="Số điện thoại"
          value={form.phone}
          onChange={handleChange}
          className="w-full border p-3 mb-3 rounded"
        />

        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="w-full border p-3 mb-3 rounded"
        />

        <textarea
          name="address"
          placeholder="Địa chỉ"
          value={form.address}
          onChange={handleChange}
          className="w-full border p-3 mb-3 rounded"
        />

        <textarea
          name="note"
          placeholder="Ghi chú (tùy chọn)"
          value={form.note}
          onChange={handleChange}
          className="w-full border p-3 mb-3 rounded"
        />
      </div>

      {/* SUMMARY */}
      <div className="bg-white p-6 rounded-xl shadow h-fit">
        <h2 className="text-xl font-semibold mb-4">Đơn hàng</h2>

        {cart.map((item) => (
          <div key={item.product_id} className="flex justify-between mb-2">
            <span>{item.product_name} x{item.quantity}</span>
            <span>{(item.price * item.quantity).toLocaleString("vi-VN")}₫</span>
          </div>
        ))}

        <hr className="my-4" />

        <div className="flex justify-between font-bold text-red-500 mb-4">
          <span>Tổng</span>
          <span>{total.toLocaleString("vi-VN")}₫</span>
        </div>

        <button
          onClick={handleSubmit}
          disabled={loading}
          className={`w-full py-3 rounded-lg text-white ${
            loading ? "bg-gray-400 cursor-not-allowed" : "bg-green-600 hover:bg-green-700"
          }`}
        >
          {loading ? "Đang xử lý..." : "Xác nhận đặt hàng"}
        </button>
      </div>
    </div>
  );
}