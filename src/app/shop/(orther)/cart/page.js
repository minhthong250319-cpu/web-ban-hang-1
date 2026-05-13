"use client";
import { useContext } from "react";
import { CartContext } from "@/context/CartProvider";
import Link from "next/link";

export default function CartPage() {
  const {
    cart,
    increaseQty,
    decreaseQty,
    removeFromCart,
  } = useContext(CartContext);

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">🛒 Giỏ hàng của bạn</h1>

      {!cart.length ? (
        <div className="text-center mt-20">
          <p className="text-gray-500 mb-4">Giỏ hàng trống 😢</p>
          <a
            href="/shop/products"
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Đi mua ngay
          </a>
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-6">
          
          {/* DANH SÁCH */}
          <div className="col-span-2 bg-white p-6 rounded-xl shadow">
            {cart.map((item) => (
              <div
                key={item.product_id}
                className="flex items-center justify-between border-b py-4"
              >
                
                {/* LEFT */}
                <div className="w-20 h-20 bg-gray-100 rounded overflow-hidden">
                <img
                  src={`/images/${item.image}`}
                  alt={item.product_name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = "/images/no-image.png";
                  }}
                />
                  <div>
                    <h3 className="font-semibold">
                      {item.product_name}
                    </h3>
                    <p className="text-gray-500 text-sm">
                      {item.price.toLocaleString("vi-VN")}₫
                    </p>
                  </div>
                </div>

                {/* QTY */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => decreaseQty(item.product_id)}
                    className="w-8 h-8 bg-gray-200 rounded hover:bg-gray-300"
                  >
                    -
                  </button>

                  <span className="px-3">{item.quantity}</span>

                  <button
                    onClick={() => increaseQty(item.product_id)}
                    className="w-8 h-8 bg-gray-200 rounded hover:bg-gray-300"
                  >
                    +
                  </button>
                </div>

                {/* PRICE */}
                <div className="text-red-500 font-bold w-32 text-right">
                  {(item.price * item.quantity).toLocaleString("vi-VN")}₫
                </div>

                {/* DELETE */}
                <button
                  onClick={() => removeFromCart(item.product_id)}
                  className="text-red-500 hover:underline"
                >
                  Xóa
                </button>
              </div>
            ))}
          </div>

          {/* TỔNG */}
          <div className="bg-white p-6 rounded-xl shadow h-fit">
            <h2 className="text-xl font-semibold mb-4">
              Tóm tắt đơn hàng
            </h2>

            <div className="flex justify-between mb-2">
              <span>Tạm tính</span>
              <span>{total.toLocaleString("vi-VN")}₫</span>
            </div>

            <div className="flex justify-between mb-4">
              <span>Phí vận chuyển</span>
              <span>0₫</span>
            </div>

            <hr className="mb-4" />

            <div className="flex justify-between text-lg font-bold text-red-500 mb-6">
              <span>Tổng</span>
              <span>{total.toLocaleString("vi-VN")}₫</span>
            </div>

            <Link href="/shop/checkout">
              <button className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700">
                Thanh toán
              </button>
            </Link>
          </div>

        </div>
      )}
    </div>
  );
}
