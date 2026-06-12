"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const offices = [
  { city: "New York", flag: "🇺🇸", address: "123 Trade Ave, New York, NY 10001", phone: "+1 212 555 0100", email: "ny@tradeglobal.com", hours: "Mon–Fri: 9AM–6PM EST" },
  { city: "London", flag: "🇬🇧", address: "45 Commerce St, London EC1A 1BB", phone: "+44 20 7946 0100", email: "london@tradeglobal.com", hours: "Mon–Fri: 9AM–6PM GMT" },
  { city: "Singapore", flag: "🇸🇬", address: "78 Harbor Road, Singapore 018956", phone: "+65 6123 4567", email: "sg@tradeglobal.com", hours: "Mon–Fri: 9AM–6PM SGT" },
  { city: "Dubai", flag: "🇦🇪", address: "Level 12, Trade Tower, Dubai", phone: "+971 4 555 0199", email: "dubai@tradeglobal.com", hours: "Sun–Thu: 9AM–6PM GST" },
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", company: "", type: "General Inquiry", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setSent(true);
    setLoading(false);
  };

  return (
    <div className="font-sans bg-white text-zinc-800">
      <Navbar />

      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-900 to-blue-700 text-white py-20 px-6 text-center">
        <span className="inline-block bg-blue-600 text-xs font-semibold px-3 py-1 rounded-full mb-4 uppercase tracking-wide">Contact Us</span>
        <h1 className="text-4xl font-bold mb-4">Get in Touch</h1>
        <p className="text-blue-100 max-w-xl mx-auto leading-8">Our global trade specialists are ready to help. Reach out for a quote, partnership inquiry, or any trade-related question.</p>
      </section>

      {/* Quick Contact Bar */}
      <section className="bg-white border-b border-zinc-200 py-6 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
          {[
            { icon: "📞", label: "Call Us", value: "+1 212 555 0100" },
            { icon: "✉️", label: "Email Us", value: "info@tradeglobal.com" },
            { icon: "🕐", label: "Working Hours", value: "Mon–Fri: 9AM–6PM EST" },
          ].map((c) => (
            <div key={c.label} className="flex items-center justify-center gap-3">
              <span className="text-2xl">{c.icon}</span>
              <div className="text-left">
                <p className="text-xs text-zinc-400 font-medium">{c.label}</p>
                <p className="text-sm font-semibold text-zinc-800">{c.value}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Form + Offices */}
      <section className="max-w-6xl mx-auto px-6 py-20 grid gap-12 lg:grid-cols-2">
        {/* Form */}
        <div>
          <h2 className="text-2xl font-bold text-zinc-900 mb-2">Send Us a Message</h2>
          <p className="text-zinc-500 text-sm mb-6">We respond to all inquiries within 24 hours on business days.</p>
          {sent ? (
            <div className="bg-green-50 border border-green-200 text-green-700 rounded-2xl px-6 py-12 text-center">
              <div className="text-5xl mb-4">✅</div>
              <p className="font-bold text-lg mb-2">Message Received!</p>
              <p className="text-sm leading-6">Thank you for reaching out. A trade specialist will contact you within 24 hours.</p>
              <button onClick={() => setSent(false)} className="mt-6 text-sm text-green-600 hover:underline font-medium">Send another message</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-zinc-600 uppercase tracking-wide">Full Name *</label>
                  <input type="text" placeholder="John Doe" required value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="border border-zinc-300 rounded-xl px-4 py-3 text-sm outline-none focus:border-blue-500" />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-zinc-600 uppercase tracking-wide">Company</label>
                  <input type="text" placeholder="Your Company" value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    className="border border-zinc-300 rounded-xl px-4 py-3 text-sm outline-none focus:border-blue-500" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-zinc-600 uppercase tracking-wide">Email *</label>
                  <input type="email" placeholder="you@company.com" required value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="border border-zinc-300 rounded-xl px-4 py-3 text-sm outline-none focus:border-blue-500" />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-zinc-600 uppercase tracking-wide">Phone</label>
                  <input type="tel" placeholder="+1 000 000 0000" value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="border border-zinc-300 rounded-xl px-4 py-3 text-sm outline-none focus:border-blue-500" />
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-zinc-600 uppercase tracking-wide">Inquiry Type</label>
                <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}
                  className="border border-zinc-300 rounded-xl px-4 py-3 text-sm outline-none focus:border-blue-500 bg-white">
                  <option>General Inquiry</option>
                  <option>Freight & Logistics</option>
                  <option>Customs Clearance</option>
                  <option>Import & Export</option>
                  <option>Warehousing</option>
                  <option>Partnership Inquiry</option>
                  <option>Pricing & Quote</option>
                </select>
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-zinc-600 uppercase tracking-wide">Message *</label>
                <textarea placeholder="Describe your inquiry in detail..." rows={5} required value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="border border-zinc-300 rounded-xl px-4 py-3 text-sm outline-none focus:border-blue-500 resize-none" />
              </div>
              <button type="submit" disabled={loading}
                className="bg-blue-700 text-white rounded-full py-3.5 text-sm font-semibold hover:bg-blue-800 transition-colors disabled:opacity-60">
                {loading ? "Sending..." : "Send Message"}
              </button>
            </form>
          )}
        </div>

        {/* Offices */}
        <div>
          <h2 className="text-2xl font-bold text-zinc-900 mb-2">Our Global Offices</h2>
          <p className="text-zinc-500 text-sm mb-6">Visit or contact your nearest TradeGlobal office.</p>
          <div className="flex flex-col gap-4">
            {offices.map((o) => (
              <div key={o.city} className="border border-zinc-200 rounded-2xl p-5 hover:shadow-md transition-shadow">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-2xl">{o.flag}</span>
                  <h3 className="font-bold text-zinc-800">{o.city}</h3>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs text-zinc-500">
                  <span>📍 {o.address}</span>
                  <span>📞 {o.phone}</span>
                  <span>✉️ {o.email}</span>
                  <span>🕐 {o.hours}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 bg-blue-50 rounded-2xl p-5">
            <p className="font-semibold text-zinc-800 mb-2">🚀 Need an Urgent Quote?</p>
            <p className="text-sm text-zinc-500 mb-4">Use our instant quote calculator for immediate pricing on your shipment.</p>
            <Link href="/quote" className="bg-blue-700 text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-blue-800 transition-colors inline-block">
              Get Instant Quote
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
