"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/dashboard", label: "Overview", icon: "📊" },
  { href: "/dashboard/users", label: "Users", icon: "👥" },
  { href: "/dashboard/services", label: "Services", icon: "🚢" },
  { href: "/dashboard/partners", label: "Partners", icon: "🤝" },
  { href: "/dashboard/stats", label: "Stats", icon: "📈" },
];

export default function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="w-56 min-h-screen bg-blue-900 text-white flex flex-col py-8 px-4 gap-2 shrink-0">
      <Link href="/" className="text-xl font-bold text-white mb-8 px-2">TradeGlobal</Link>
      {links.map((l) => (
        <Link
          key={l.href}
          href={l.href}
          className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
            pathname === l.href ? "bg-blue-700" : "hover:bg-blue-800"
          }`}
        >
          <span>{l.icon}</span>
          {l.label}
        </Link>
      ))}
      <div className="mt-auto">
        <Link href="/login" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-blue-300 hover:text-white hover:bg-blue-800 transition-colors">
          <span>🚪</span> Logout
        </Link>
      </div>
    </aside>
  );
}
