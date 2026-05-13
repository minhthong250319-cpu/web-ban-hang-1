"use client";
import { useEffect, useState } from "react";
import { getProducts } from "@/services/productService";
import Link from "next/link";

export default function ProductsPage() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await getProducts();
      setData(res.data || res);
    } catch (err) {
      console.log(err);
    }
  };

  return (
  <div className="p-6 bg-gray-100 min-h-screen">
    <h1 className="text-3xl font-bold mb-6 text-center">
      Danh sách sản phẩm
    </h1>

    <div className="grid grid-cols-4 gap-6">
      {data.map((item) => (
        <div
          key={item.product_id}
          className="bg-white rounded-2xl shadow-md p-4 hover:shadow-xl transition"
        >
          {/* IMAGE FAKE */}
          <div className="w-full h-40 mb-3 rounded overflow-hidden bg-gray-100 flex items-center justify-center">
            <img
              src={
                item.image?.startsWith("/")
                  ? item.image
                  : `/images/${item.image}`
              }
              alt={item.product_name}
              className="max-w-full max-h-full object-contain"
            />
          </div>
          <h3 className="font-semibold text-lg mb-1">
            {item.product_name}
          </h3>

          <p className="text-red-500 font-bold mb-3">
            {item.price?.toLocaleString("vi-VN")}₫
          </p>

          <Link href={`/shop/products/${item.product_id}`}>
            <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
              Xem chi tiết
            </button>
          </Link>
        </div>
      ))}
    </div>
  </div>
);
}