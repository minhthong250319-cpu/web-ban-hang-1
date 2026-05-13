"use client";
import Link from "next/link";
import { shopMenu } from "@/data/menu";

export default function Menu() {
  return (
    <nav style={{ display: "flex", gap: "15px" }}>
      {shopMenu.map((item) => (
        <Link key={item.href} href={item.href}>{item.label}</Link>
      ))}
    </nav>
  );
}