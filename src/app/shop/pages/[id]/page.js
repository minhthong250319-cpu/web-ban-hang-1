"use client";

import { useEffect, useState } from "react";
import { getPageById } from "@/services/pageService";
import { use } from "react";

export default function PageDetail({ params }) {
  // unwrap params
  const { id } = use(params); // ✅ Next.js App Router require use()

  const [page, setPage] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPage = async () => {
      try {
        const data = await getPageById(id);
        setPage(data);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };
    fetchPage();
  }, [id]);

  if (loading)
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-gray-500 text-lg">Đang tải bài viết...</p>
      </div>
    );

  if (!page)
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-gray-500 text-lg">Bài viết không tồn tại</p>
      </div>
    );

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-4xl font-extrabold mb-4 text-gray-800">
        {page.title}
      </h1>
      <p className="text-gray-500 mb-6">
        Ngày tạo: {new Date(page.created_at).toLocaleDateString()}
      </p>

      <div className="prose prose-lg prose-gray max-w-none">
        <div dangerouslySetInnerHTML={{ __html: page.content }} />
      </div>
    </div>
  );
}