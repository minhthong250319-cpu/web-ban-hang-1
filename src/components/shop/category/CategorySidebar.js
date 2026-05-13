"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function CategorySidebar({
  categories = [],
  selected,
  onSelect,
}) {
  const [openCategory, setOpenCategory] = useState(false);

  return (
    <aside className="w-72 bg-white p-5 rounded-2xl shadow border sticky top-20 h-fit">
      <h3 className="font-bold text-lg mb-4">🔎 Bộ lọc</h3>

      {/* DANH MỤC */}
      <div>
        {/* HEADER */}
        <button
          onClick={() => setOpenCategory(!openCategory)}
          className="w-full flex justify-between items-center font-semibold mb-3"
        >
          <span>📂 Danh mục</span>
          <ChevronDown
            size={16}
            className={`transition-transform duration-300 ${
              openCategory ? "rotate-180" : ""
            }`}
          />
        </button>

        {/* LIST */}
        <div
        className={`transition-all duration-300 ${
            openCategory ? "max-h-100 overflow-y-auto pr-1" : "max-h-0 overflow-hidden"
        }`}
        >
          <div className="flex flex-col gap-2">

            {/* TẤT CẢ */}
            <button
              onClick={() => onSelect(null)}
              className={`text-left px-3 py-2 rounded-lg ${
                !selected
                  ? "bg-blue-500 text-white"
                  : "bg-gray-50 hover:bg-gray-100"
              }`}
            >
              Tất cả
            </button>

            {/* TẤT CẢ CATEGORY = BUTTON */}
            {categories.map((cat) => (
              <button
                key={cat.cat_id}
                onClick={() => onSelect(cat.cat_id)}
                className={`text-left px-3 py-2 rounded-lg transition ${
                  selected === cat.cat_id
                    ? "bg-blue-500 text-white"
                    : "bg-gray-50 hover:bg-gray-100"
                }`}
              >
                {cat.cat_name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}