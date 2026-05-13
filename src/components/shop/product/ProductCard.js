import Card from "@/components/common/Card";
import Link from "next/link";
import { useContext } from "react";
import { CartContext } from "@/context/CartProvider";

export default function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);

  return (
    <Card className="w-64 hover:shadow-xl hover:scale-105 transition duration-300">
      
      {/* IMAGE */}
      <div className="w-full h-40 mb-3 rounded overflow-hidden bg-gray-100">
        <img
          src={`/images/${product.image}`}
          alt={product.product_name}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.src = "/images/no-image.png"; // fallback nếu lỗi
          }}
        />
      </div>

      {/* NAME */}
      <h4 className="font-semibold text-lg mb-2 line-clamp-1">
        {product.product_name}
      </h4>

      {/* PRICE */}
      <p className="text-red-500 font-bold mb-3">
        {product.price?.toLocaleString("vi-VN")}₫
      </p>

      {/* ACTION */}
      <div className="flex gap-2">
        <Link href={`/shop/products/${product.product_id}`}>
          <button className="flex-1 bg-gray-200 py-1 rounded hover:bg-gray-300">
            Xem
          </button>
        </Link>

        <button
          onClick={() => addToCart(product)}
          className="flex-1 bg-green-600 text-white py-1 rounded hover:bg-green-700"
        >
          + Giỏ
        </button>
      </div>
    </Card>
  );
}