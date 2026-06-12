"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/services", label: "Services" },
  { href: "/tracking", label: "Track Shipment" },
  { href: "/quote", label: "Get a Quote" },
  { href: "/partners", label: "Partners" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="bg-black/70 backdrop-blur-md border-b border-white/10 sticky top-0 z-50 shadow-sm">
      {/* Top bar */}
      <div className="bg-zinc-950/90 text-zinc-400 text-xs px-6 md:px-10 py-1.5 flex justify-between items-center border-b border-white/5">
        <span>📞 +1 212 555 0100 &nbsp;|&nbsp; ✉️ info@tradeglobal.com</span>
        <span className="hidden sm:block text-zinc-500">🌍 Serving 150+ Countries Worldwide</span>
      </div>

      {/* Main Nav */}
      <nav className="flex justify-between items-center px-6 md:px-10 py-4">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-lg flex items-center justify-center text-black font-extrabold text-sm shadow-[0_0_10px_rgba(6,182,212,0.5)]">TG</div>
          <span className="font-bold text-lg text-white group-hover:text-cyan-400 transition-colors">TradeGlobal</span>
        </Link>

        <div className="hidden md:flex items-center gap-6 text-sm">
          {links.map((l) => (
            <Link key={l.href} href={l.href}
              className={`font-medium transition-colors ${pathname === l.href ? "text-cyan-400 text-shadow-sm shadow-cyan-500" : "text-zinc-300 hover:text-cyan-400"}`}>
              {l.label}
            </Link>
          ))}
          <Link href="/login" className="bg-cyan-500 hover:bg-cyan-400 text-black px-5 py-2 rounded-full text-sm font-semibold shadow-[0_0_15px_rgba(6,182,212,0.4)] transition-all">
            User Login
          </Link>
          <Link href="/admin-login" className="border border-white/20 text-zinc-300 px-5 py-2 rounded-full text-sm font-medium hover:bg-white/10 hover:text-white transition-all">
            Admin
          </Link>
        </div>

        <button className="md:hidden text-zinc-300 hover:text-white text-2xl" onClick={() => setOpen(!open)}>
          {open ? "✕" : "☰"}
        </button>
      </nav>

      {open && (
        <div className="md:hidden flex flex-col px-6 py-4 gap-4 border-t border-white/10 bg-black/95 backdrop-blur-lg text-sm">
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)}
              className={`font-medium transition-colors ${pathname === l.href ? "text-cyan-400" : "text-zinc-300"}`}>
              {l.label}
            </Link>
          ))}
          <Link href="/login" onClick={() => setOpen(false)}
            className="bg-cyan-500 hover:bg-cyan-400 text-black px-4 py-2 rounded-full text-sm font-semibold text-center shadow-[0_0_15px_rgba(6,182,212,0.3)]">
            User Login
          </Link>
          <Link href="/admin-login" onClick={() => setOpen(false)}
            className="border border-white/20 text-zinc-300 px-4 py-2 rounded-full text-sm font-medium text-center hover:bg-white/5">
            Admin Login
          </Link>
        </div>
      )}
    </header>
  );
}
