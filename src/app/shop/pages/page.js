"use client";
import { useEffect, useState } from "react";
import { getPages } from "@/services/pageService";
import Link from "next/link";

export default function PagesList() {
  const [pages, setPages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPages = async () => {
      try {
        const data = await getPages();
        setPages(data);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };
    fetchPages();
  }, []);

  if (loading)
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-gray-500 text-lg">Đang tải bài viết...</p>
      </div>
    );

  if (!pages.length)
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-gray-500 text-lg">Chưa có bài viết nào</p>
      </div>
    );

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-4xl font-extrabold mb-8 text-gray-800">
        📝 Danh sách bài viết
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {pages.map((page) => (
          <Link
            key={page.page_id}
            href={`/shop/pages/${page.page_id}`}
            className="block bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 p-6"
          >
            <h2 className="text-xl font-bold text-gray-800 mb-2 hover:text-blue-600">
              {page.title}
            </h2>
            <p className="text-gray-500 text-sm mb-4">
              Ngày tạo: {new Date(page.created_at).toLocaleDateString()}
            </p>
            <p className="text-gray-600 line-clamp-3">
              {page.content.replace(/<\/?[^>]+(>|$)/g, "")}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}