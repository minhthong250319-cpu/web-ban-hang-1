"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { adminMenu } from "@/data/adminMenu";

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="p-4 bg-gray-100 h-full">
      <ul className="space-y-2">
        {adminMenu.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className={`block p-2 rounded ${
                pathname === item.href
                  ? "bg-blue-500 text-white"
                  : "hover:bg-gray-200"
              }`}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}