"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const services = [
  { icon: "🚢", title: "Import & Export", desc: "End-to-end management of international goods movement with full documentation.", slug: "import-export" },
  { icon: "🚛", title: "Freight & Logistics", desc: "Multimodal freight solutions via air, sea, road and rail globally.", slug: "logistics" },
  { icon: "📋", title: "Customs Clearance", desc: "Fast and compliant customs processing at all major ports worldwide.", slug: "customs-clearance" },
  { icon: "📦", title: "Warehousing", desc: "Secure, climate-controlled storage with real-time inventory management.", slug: "warehousing" },
];

const stats = [
  { value: "150+", label: "Countries Served" },
  { value: "20K+", label: "Shipments Delivered" },
  { value: "500+", label: "Global Partners" },
  { value: "99%", label: "On-Time Delivery" },
];

const testimonials = [
  { name: "Michael Chen", role: "CEO, Pacific Imports Ltd.", text: "TradeGlobal transformed our supply chain. Their customs expertise saved us weeks of delays and thousands in penalties." },
  { name: "Amira Hassan", role: "Logistics Manager, Gulf Trade Co.", text: "Reliable, transparent, and professional. We've shipped to 40+ countries through TradeGlobal without a single issue." },
  { name: "David Okafor", role: "Director, AfriTrade Group", text: "The real-time tracking and dedicated support team give us complete peace of mind on every shipment." },
];

const whyUs = [
  { icon: "🌐", title: "Global Network", desc: "Access to 500+ vetted logistics partners across 150 countries." },
  { icon: "⚡", title: "Fast Clearance", desc: "Average customs clearance time of under 24 hours at major ports." },
  { icon: "🔒", title: "Secure & Insured", desc: "All shipments fully insured with end-to-end cargo protection." },
  { icon: "📊", title: "Real-Time Tracking", desc: "Live shipment tracking with instant status updates and alerts." },
  { icon: "💼", title: "Dedicated Support", desc: "Assigned trade specialist for every account, available 24/7." },
  { icon: "📜", title: "Full Compliance", desc: "ISO 9001 certified with expertise in all international trade regulations." },
];

export default function Home() {
  const [visible, setVisible] = useState(false);

  useEffect(() => { setTimeout(() => setVisible(true), 100); }, []);

  return (
    <div className="font-sans bg-transparent text-white">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden py-28 md:py-36 border-b border-white/10">
        <div className="absolute inset-0 bg-gradient-to-b from-cyan-950/10 via-transparent to-transparent opacity-50" />
        <div className={`relative max-w-6xl mx-auto px-6 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="inline-block bg-zinc-950 text-cyan-400 border border-cyan-500/30 text-xs font-semibold px-4 py-1.5 rounded-full mb-6 tracking-wider uppercase shadow-[0_0_15px_rgba(6,182,212,0.1)]">
            Trusted Global Trade Partner Since 2009
          </span>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight max-w-3xl mb-6 tracking-tight">
            Connecting Markets <br className="hidden md:block" />
            <span className="text-cyan-400 glow-text-cyan bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Across the Globe</span>
          </h1>
          <p className="text-zinc-400 text-lg max-w-2xl leading-8 mb-10">
            We simplify international trade with end-to-end logistics, customs expertise, and a worldwide network of trusted partners — so you can focus on growing your business.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/quote" className="bg-cyan-500 hover:bg-cyan-400 text-black px-7 py-3.5 rounded-full font-bold text-sm shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all">
              Get a Free Quote
            </Link>
            <Link href="/services" className="border border-white/20 text-white px-7 py-3.5 rounded-full font-semibold text-sm hover:bg-white/10 transition-all">
              Explore Services
            </Link>
          </div>
        </div>
      </section>

      {/* Portal Selection */}
      <section className="py-20 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-cyan-400 text-xs font-bold uppercase tracking-widest bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20">Choose your portal</span>
            <h2 className="text-3xl font-extrabold text-white mt-4 tracking-tight">Sign in as admin, seller, or buyer</h2>
            <p className="text-zinc-500 mt-3 max-w-2xl mx-auto text-sm">Each portal gives access to the right workflow: admin approval, seller product requests, and buyer product browsing.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            <Link href="/admin-login" className="group block rounded-3xl border border-white/10 p-8 hover:border-cyan-500/50 hover:shadow-[0_0_20px_rgba(6,182,212,0.15)] transition-all bg-zinc-950/40 backdrop-blur-md">
              <span className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 text-black font-extrabold text-xl mb-4">A</span>
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">Admin Portal</h3>
              <p className="text-sm text-zinc-500 mb-4 leading-6">Login with the single approved admin email and manage seller requests, products, and sales.</p>
              <span className="text-cyan-400 text-sm font-semibold group-hover:underline">Go to admin login →</span>
            </Link>
            <Link href="/seller-login" className="group block rounded-3xl border border-white/10 p-8 hover:border-emerald-500/50 hover:shadow-[0_0_20px_rgba(16,185,129,0.15)] transition-all bg-zinc-950/40 backdrop-blur-md">
              <span className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-600 text-black font-extrabold text-xl mb-4">S</span>
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors">Seller Portal</h3>
              <p className="text-sm text-zinc-500 mb-4 leading-6">Add product requests, send them for approval, and track your pending inventory.</p>
              <span className="text-emerald-400 text-sm font-semibold group-hover:underline">Go to seller login →</span>
            </Link>
            <Link href="/login" className="group block rounded-3xl border border-white/10 p-8 hover:border-purple-500/50 hover:shadow-[0_0_20px_rgba(168,85,247,0.15)] transition-all bg-zinc-950/40 backdrop-blur-md">
              <span className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-400 to-indigo-600 text-black font-extrabold text-xl mb-4">B</span>
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-purple-400 transition-colors">Buyer Portal</h3>
              <p className="text-sm text-zinc-500 mb-4 leading-6">Browse approved products from all sellers, search by name, and sort by price.</p>
              <span className="text-purple-400 text-sm font-semibold group-hover:underline">Go to buyer login →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-zinc-950/80 border-b border-white/10 py-10 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="text-4xl font-black text-cyan-400 glow-text-cyan">{s.value}</p>
              <p className="text-zinc-500 text-xs uppercase tracking-widest mt-2">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="max-w-6xl mx-auto px-6 py-20 border-b border-white/10">
        <div className="text-center mb-12">
          <span className="text-cyan-400 text-xs font-bold uppercase tracking-widest bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20">What We Offer</span>
          <h2 className="text-3xl font-extrabold text-white mt-4 tracking-tight">Comprehensive Trade Solutions</h2>
          <p className="text-zinc-500 mt-3 max-w-xl mx-auto text-sm">From door-to-door freight to customs compliance, we cover every aspect of your international trade needs.</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <Link href={`/services/${s.slug}`} key={s.slug}
              className="border border-white/5 rounded-2xl p-6 hover:border-cyan-500/30 hover:bg-zinc-950/60 transition-all bg-zinc-950/30 backdrop-blur-sm group">
              <div className="text-4xl mb-4 filter drop-shadow-[0_0_8px_rgba(255,255,255,0.2)]">{s.icon}</div>
              <h3 className="font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">{s.title}</h3>
              <p className="text-sm text-zinc-500 leading-6">{s.desc}</p>
              <span className="inline-block mt-4 text-xs text-cyan-400 font-semibold group-hover:underline">Learn more →</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Why Us */}
      <section className="py-20 px-6 border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-cyan-400 text-xs font-bold uppercase tracking-widest bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20">Why TradeGlobal</span>
            <h2 className="text-3xl font-extrabold text-white mt-4 tracking-tight">The Smart Choice for Global Trade</h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {whyUs.map((w) => (
              <div key={w.title} className="bg-zinc-950/30 backdrop-blur-sm rounded-2xl p-6 border border-white/5 hover:border-cyan-500/20 transition-all flex gap-4">
                <div className="text-3xl mt-1">{w.icon}</div>
                <div>
                  <h3 className="font-bold text-white mb-1">{w.title}</h3>
                  <p className="text-sm text-zinc-500 leading-6">{w.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-6xl mx-auto px-6 py-20 border-b border-white/10">
        <div className="text-center mb-12">
          <span className="text-cyan-400 text-xs font-bold uppercase tracking-widest bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20">Simple Process</span>
          <h2 className="text-3xl font-extrabold text-white mt-4 tracking-tight">How It Works</h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { step: "01", title: "Request a Quote", desc: "Fill in your shipment details and get an instant price estimate." },
            { step: "02", title: "Book & Pay", desc: "Confirm your booking and pay securely through our platform." },
            { step: "03", title: "We Handle It", desc: "Our team manages pickup, documentation, and customs clearance." },
            { step: "04", title: "Track & Receive", desc: "Monitor your shipment in real time until delivery." },
          ].map((h) => (
            <div key={h.step} className="text-center">
              <div className="w-12 h-12 rounded-full bg-cyan-500 text-black font-extrabold text-sm flex items-center justify-center mx-auto mb-4 shadow-[0_0_15px_rgba(6,182,212,0.3)]">{h.step}</div>
              <h3 className="font-bold text-white mb-2">{h.title}</h3>
              <p className="text-sm text-zinc-500 leading-6 px-4">{h.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-zinc-950/60 border-b border-white/10 py-20 px-6 backdrop-blur-md">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-cyan-400 text-xs font-bold uppercase tracking-widest bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20">Client Stories</span>
            <h2 className="text-3xl font-extrabold text-white mt-4 tracking-tight">Trusted by Businesses Worldwide</h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-3">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-zinc-950/80 rounded-2xl p-6 border border-white/5 shadow-inner">
                <p className="text-zinc-400 text-sm leading-7 mb-5 italic">&ldquo;{t.text}&rdquo;</p>
                <div>
                  <p className="font-bold text-white text-sm">{t.name}</p>
                  <p className="text-cyan-400 text-xs mt-1 font-medium">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="bg-zinc-950/80 border border-white/10 rounded-3xl p-10 md:p-14 flex flex-col md:flex-row items-center justify-between gap-8 text-white shadow-[0_0_30px_rgba(6,182,212,0.08)] backdrop-blur-md">
          <div>
            <h2 className="text-3xl font-extrabold mb-3 tracking-tight">Ready to Ship Globally?</h2>
            <p className="text-zinc-400 max-w-lg leading-7 text-sm">Get a free quote in minutes and let our experts handle your entire trade process from pickup to delivery.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 shrink-0 w-full sm:w-auto">
            <Link href="/quote" className="bg-cyan-500 hover:bg-cyan-400 text-black px-7 py-3.5 rounded-full font-bold text-sm shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all text-center">
              Get Free Quote
            </Link>
            <Link href="/contact" className="border border-white/20 text-white px-7 py-3.5 rounded-full font-semibold text-sm hover:bg-white/10 transition-all text-center">
              Talk to an Expert
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
