"use client";

import Link from "next/link";
import { shopMenu } from "@/data/menu";
import { useContext } from "react";
import { AuthContext } from "@/context/AuthProvider";
import { CartContext } from "@/context/CartProvider";



export default function Header() {
  const { user, logout } = useContext(AuthContext);
  const { cart } = useContext(CartContext);

  const totalQty = cart.reduce((sum, i) => sum + i.quantity, 0);
  return (
    <header className="bg-white shadow-md px-8 py-4 flex justify-between items-center sticky top-0 z-50">
      
      {/* LOGO */}
      <Link href="/shop" className="text-2xl font-bold text-blue-600">
        🛍 TordenShop
      </Link>

      {/* MENU */}
      <nav>
        <ul className="flex gap-8 font-medium">
          {shopMenu.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="hover:text-blue-600 transition"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* RIGHT */}
      <div className="flex items-center gap-6">
        
        {/* CART */}
        <Link href="/shop/cart" className="relative text-2xl">
          🛒
          <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs px-1 rounded-full">
            {totalQty}
          </span>
        </Link>

        {/* USER */}
        {user ? (
          <div className="flex items-center gap-3">
            <div className="bg-gray-200 w-8 h-8 rounded-full flex items-center justify-center">
              👤
            </div>

            <span className="text-sm">
              Xin chào, <b>{user.fullname}</b>
            </span>

            <button
              onClick={logout}
              className="text-red-500 hover:underline text-sm"
            >
              Đăng xuất
            </button>
          </div>
        ) : (
          <Link
            href="/shop/login"
            className="bg-blue-600 text-white px-4 py-1 rounded-lg hover:bg-blue-700 transition"
          >
            Đăng nhập
          </Link>
        )}
      </div>
    </header>
  );
}