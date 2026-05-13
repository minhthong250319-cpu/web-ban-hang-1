"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getProductById } from "@/services/productService";

export default function ProductDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getProductById(id);
        setProduct(res.data || res);
      } catch (err) {
        console.log(err);
      }
    };

    fetchData();
  }, [id]);

  if (!product) return <p>Loading...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Chi tiết sản phẩm</h1>

      <p><b>ID:</b> {product.product_id}</p>
      <p><b>Tên:</b> {product.product_name}</p>
      <p><b>Giá:</b> {product.price?.toLocaleString("vi-VN")}₫</p>
      <p><b>Mô tả:</b> {product.detail}</p>

      {product.image && (
        <img
          src={product.image}
          alt={product.product_name}
          width={200}
        />
      )}

      <br />

      <button
        onClick={() => router.push("/admin/products")}
        className="mt-3 bg-gray-600 text-white px-3 py-1 rounded"
      >
        ← Quay lại
      </button>
    </div>
  );
}