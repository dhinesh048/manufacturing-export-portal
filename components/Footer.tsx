import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-black/90 text-zinc-400 font-sans border-t border-white/10 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-6 py-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">

        {/* Brand */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-lg flex items-center justify-center text-black font-extrabold text-sm shadow-[0_0_10px_rgba(6,182,212,0.4)]">TG</div>
            <span className="font-bold text-white text-lg tracking-wide">TradeGlobal</span>
          </div>
          <p className="text-sm leading-6 text-zinc-500">Your trusted partner in international trade, logistics, and global supply chain solutions since 2009.</p>
          <div className="flex gap-3 mt-2">
            {["LinkedIn", "Twitter", "Facebook"].map((s) => (
              <a key={s} href="#" className="text-xs bg-zinc-950 hover:bg-cyan-500 text-zinc-400 hover:text-black px-3 py-1.5 rounded-full border border-white/10 transition-all font-medium">{s}</a>
            ))}
          </div>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-xs glow-text-cyan">Services</h4>
          <ul className="flex flex-col gap-2 text-sm">
            {["Import & Export", "Logistics", "Customs Clearance", "Warehousing", "Get a Quote"].map((s) => (
              <li key={s}><Link href="/services" className="hover:text-cyan-400 transition-colors">{s}</Link></li>
            ))}
          </ul>
        </div>

        {/* Company */}
        <div>
          <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-xs glow-text-cyan">Company</h4>
          <ul className="flex flex-col gap-2 text-sm">
            {[
              { label: "About Us", href: "/stats" },
              { label: "Partners", href: "/partners" },
              { label: "Blog", href: "/blog" },
              { label: "Track Shipment", href: "/tracking" },
              { label: "Contact", href: "/contact" },
            ].map((l) => (
              <li key={l.label}><Link href={l.href} className="hover:text-cyan-400 transition-colors">{l.label}</Link></li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-xs glow-text-cyan">Contact Us</h4>
          <ul className="flex flex-col gap-3 text-sm text-zinc-500">
            <li>📍 123 Trade Ave, New York, NY 10001</li>
            <li>📞 +1 212 555 0100</li>
            <li>✉️ info@tradeglobal.com</li>
            <li>🕐 Mon–Fri: 9AM – 6PM EST</li>
          </ul>
          <div className="mt-5 flex flex-col gap-2">
            <p className="text-xs text-zinc-600">Certified & Trusted</p>
            <div className="flex gap-2 flex-wrap">
              {["ISO 9001", "FIATA", "WCO"].map((c) => (
                <span key={c} className="text-xs bg-zinc-950 text-zinc-500 px-2 py-1 rounded border border-white/5 font-mono">{c}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 px-6 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-zinc-600 max-w-6xl mx-auto">
        <p>© {new Date().getFullYear()} TradeGlobal Inc. All rights reserved.</p>
        <div className="flex gap-4">
          <a href="/admin-login" className="hover:text-cyan-400 transition-colors">Admin Login</a>
          <a href="#" className="hover:text-cyan-400 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-cyan-400 transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-cyan-400 transition-colors">Cookie Policy</a>
        </div>
      </div>
    </footer>
  );
}
