import Link from "next/link";

const menus = [
  { href: "#product", label: "제품" },
  { href: "#price", label: "요금제" },
  { href: "#blog", label: "블로그" },
];

export default function HeaderPage() {
  return (
    <header className="flex items-center justify-between border-b border-border px-6 py-4">
      <p className="text-xl font-bold text-brand">Flow</p>
      <nav className="flex gap-6">
        {menus.map((menu) => (
          <Link key={menu.href} href={menu.href}>
            {menu.label}
          </Link>
        ))}
      </nav>
      <button type="button" aria-label="메뉴 열기">
        <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
          <path
            d="M4 6h16M4 12h16M4 18h16"
            stroke="currentColor"
            strokeWidth="2"
          />
        </svg>
      </button>
    </header>
  );
}
