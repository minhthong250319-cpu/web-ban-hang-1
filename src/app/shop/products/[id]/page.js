"use client";
import { useEffect, useState, useContext } from "react";
import { getProductById } from "@/services/productService";
import { useParams } from "next/navigation";
import { CartContext } from "@/context/CartProvider";


export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    if (id) fetchDetail();
  }, [id]);

  const fetchDetail = async () => {
    try {
      const res = await getProductById(id);
      setProduct(res.data || res);
    } catch (err) {
      console.log(err);
    }
  };

  if (!product) return <p className="p-6">Loading...</p>;

return (
  <div className="p-10 bg-gray-100 min-h-screen">
    <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-6 grid grid-cols-2 gap-6">
      
      {/* IMAGE */}
      <div className="h-80 rounded overflow-hidden">
        <img
          src={
            product.image
              ? `/images/${product.image}`
              : "/images/no-image.png"
          }
          alt={product.product_name}
          className="w-full h-full object-cover"
        />
      </div>
      
      {/* INFO */}
      <div>
        <h1 className="text-2xl font-bold mb-4">
          {product.product_name}
        </h1>

        <p className="text-red-500 text-xl font-semibold mb-4">
          {product.price?.toLocaleString("vi-VN")}₫
        </p>

        <p className="text-gray-600 mb-6">
          10 điểm không có nhưng
        </p>

        <button
          onClick={() => addToCart(product)}
          className="flex-1 bg-green-600 text-white py-1 rounded hover:bg-green-700"
        >
          Thêm sản phẩm
        </button>
      </div>
    </div>
  </div>
);
}