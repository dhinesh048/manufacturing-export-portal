import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

const stats = [
  { value: "150+", label: "Countries Served", icon: "🌍" },
  { value: "20K+", label: "Shipments Delivered", icon: "📦" },
  { value: "500+", label: "Global Partners", icon: "🤝" },
  { value: "15+", label: "Years of Experience", icon: "🏆" },
  { value: "99%", label: "On-Time Delivery", icon: "⏱️" },
  { value: "24/7", label: "Customer Support", icon: "💬" },
];

const team = [
  { name: "Robert Hayes", role: "CEO & Founder", initials: "RH" },
  { name: "Sarah Lin", role: "Head of Logistics", initials: "SL" },
  { name: "James Carter", role: "Chief Trade Officer", initials: "JC" },
  { name: "Emma Torres", role: "Director of Operations", initials: "ET" },
];

const certifications = ["ISO 9001:2015", "FIATA Member", "WCO Accredited", "AEO Certified", "IATA Approved", "C-TPAT Certified"];

export default function AboutPage() {
  return (
    <div className="font-sans bg-white text-zinc-800">
      <Navbar />

      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-900 to-blue-700 text-white py-20 px-6 text-center">
        <span className="inline-block bg-blue-600 text-xs font-semibold px-3 py-1 rounded-full mb-4 uppercase tracking-wide">About Us</span>
        <h1 className="text-4xl font-bold mb-4">15 Years of Global Trade Excellence</h1>
        <p className="text-blue-100 max-w-2xl mx-auto leading-8">Founded in 2009, TradeGlobal has grown from a small freight broker to one of the world's most trusted international trade and logistics companies.</p>
      </section>

      {/* Mission & Vision */}
      <section className="max-w-6xl mx-auto px-6 py-20 grid gap-10 lg:grid-cols-2">
        <div className="bg-blue-50 rounded-3xl p-8">
          <div className="text-3xl mb-3">🎯</div>
          <h2 className="text-2xl font-bold text-zinc-900 mb-3">Our Mission</h2>
          <p className="text-zinc-600 leading-8">To simplify global trade for businesses of all sizes by providing reliable, transparent, and technology-driven logistics and customs solutions that connect markets and create opportunities worldwide.</p>
        </div>
        <div className="bg-zinc-50 rounded-3xl p-8">
          <div className="text-3xl mb-3">🔭</div>
          <h2 className="text-2xl font-bold text-zinc-900 mb-3">Our Vision</h2>
          <p className="text-zinc-600 leading-8">To become the world's most trusted trade facilitation platform, enabling seamless commerce between every nation — making international trade as simple as local commerce.</p>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-blue-700 text-white py-16 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="text-3xl mb-2">{s.icon}</div>
              <p className="text-3xl font-bold">{s.value}</p>
              <p className="text-blue-200 text-xs mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <span className="text-blue-600 text-sm font-semibold uppercase tracking-wide">Leadership</span>
          <h2 className="text-3xl font-bold text-zinc-900 mt-2">Meet Our Team</h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m) => (
            <div key={m.name} className="border border-zinc-200 rounded-2xl p-6 text-center hover:shadow-md transition-shadow">
              <div className="w-16 h-16 rounded-full bg-blue-700 text-white flex items-center justify-center font-bold text-lg mx-auto mb-4">{m.initials}</div>
              <h3 className="font-bold text-zinc-800">{m.name}</h3>
              <p className="text-sm text-zinc-500 mt-1">{m.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Certifications */}
      <section className="bg-zinc-50 py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-blue-600 text-sm font-semibold uppercase tracking-wide">Accreditations</span>
          <h2 className="text-2xl font-bold text-zinc-900 mt-2 mb-8">Certified & Compliant</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {certifications.map((c) => (
              <span key={c} className="bg-white border border-zinc-200 rounded-full px-5 py-2.5 text-sm font-semibold text-zinc-700 shadow-sm">{c}</span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl font-bold text-zinc-900 mb-4">Ready to Trade Globally?</h2>
        <p className="text-zinc-500 mb-8">Join thousands of businesses that trust TradeGlobal for their international trade needs.</p>
        <Link href="/quote" className="bg-blue-700 text-white px-8 py-3.5 rounded-full font-semibold text-sm hover:bg-blue-800 transition-colors">
          Get a Free Quote
        </Link>
      </section>

      <Footer />
    </div>
  );
}
