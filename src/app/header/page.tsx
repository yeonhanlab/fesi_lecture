"use client";

import Link from "next/link";
import { useState } from "react";

const menus = [
  { href: "#product", label: "제품" },
  { href: "#price", label: "요금제" },
  { href: "#blog", label: "블로그" },
];

export default function HeaderPage() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="relative flex items-center justify-between border-b border-border px-6 py-4">
      <p className="text-xl font-bold text-brand">Flow</p>
      <nav className="hidden gap-6 md:flex">
        {menus.map((menu) => (
          <Link key={menu.href} href={menu.href}>
            {menu.label}
          </Link>
        ))}
      </nav>
      <button
        type="button"
        aria-label="메뉴"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden"
      >
        <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
          <path
            d="M4 6h16M4 12h16M4 18h16"
            stroke="currentColor"
            strokeWidth="2"
          />
        </svg>
      </button>
      <nav className="absolute top-full right-6 mt-2 w-40 rounded-xl border border-border bg-white p-2 shadow-lg md:hidden">
        {menus.map((menu) => (
          <Link
            key={menu.href}
            href={menu.href}
            className="block rounded-lg px-4 py-2 hover:bg-muted"
          >
            {menu.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
