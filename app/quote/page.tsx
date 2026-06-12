"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const RATES: Record<string, number> = {
  "Import & Export": 2.5,
  "Logistics": 1.8,
  "Customs Clearance": 1.2,
  "Warehousing": 0.9,
};

export default function QuotePage() {
  const [form, setForm] = useState({ name: "", email: "", origin: "", destination: "", weight: "", serviceType: "Logistics" });
  const [estimate, setEstimate] = useState<number | null>(null);
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(false);
  const [payLoading, setPayLoading] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("payment") === "success") setPaymentStatus("success");
    if (params.get("payment") === "cancelled") setPaymentStatus("cancelled");
  }, []);

  const calculate = () => {
    const w = parseFloat(form.weight);
    if (!w || w <= 0) return;
    const rate = RATES[form.serviceType] || 1.5;
    setEstimate(Math.round(w * rate * 10) / 10);
    setSaved(false);
  };

  const saveQuote = async () => {
    if (!estimate) return;
    setLoading(true);
    await fetch("/api/quote", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, weight: parseFloat(form.weight), estimatedPrice: estimate }),
    });
    setSaved(true);
    setLoading(false);
  };

  const handlePayment = async () => {
    if (!estimate) return;
    setPayLoading(true);
    const res = await fetch("/api/stripe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount: estimate, description: `${form.serviceType} - ${form.origin} to ${form.destination}`, email: form.email }),
    });
    const { url, error } = await res.json();
    if (error) { alert(error); setPayLoading(false); return; }
    window.location.href = url;
  };

  return (
    <main className="min-h-screen bg-white font-sans">
      <nav className="flex justify-between items-center px-10 py-5 border-b border-zinc-200">
        <Link href="/" className="font-bold text-xl text-blue-700">TradeGlobal</Link>
        <div className="flex gap-6 text-sm text-zinc-500">
          <Link href="/services" className="hover:text-zinc-900">Services</Link>
          <Link href="/quote" className="text-blue-700 font-medium">Quote</Link>
          <Link href="/tracking" className="hover:text-zinc-900">Track Shipment</Link>
          <Link href="/blog" className="hover:text-zinc-900">Blog</Link>
          <Link href="/contact" className="hover:text-zinc-900">Contact</Link>
          <Link href="/login" className="text-blue-700 font-medium">Login</Link>
        </div>
      </nav>

      <section className="bg-blue-50 py-16 px-6 text-center">
        <h1 className="text-4xl font-bold text-blue-900 mb-3">Get a Quote</h1>
        <p className="text-zinc-500 max-w-xl mx-auto">Calculate your shipping cost instantly and pay securely.</p>
      </section>

      {paymentStatus === "success" && (
        <div className="max-w-2xl mx-auto mt-6 px-6">
          <div className="bg-green-50 border border-green-200 text-green-700 rounded-xl px-6 py-4 text-center text-sm">
            ✅ Payment successful! Your shipment has been confirmed.
          </div>
        </div>
      )}
      {paymentStatus === "cancelled" && (
        <div className="max-w-2xl mx-auto mt-6 px-6">
          <div className="bg-yellow-50 border border-yellow-200 text-yellow-700 rounded-xl px-6 py-4 text-center text-sm">
            ⚠️ Payment was cancelled. You can try again below.
          </div>
        </div>
      )}

      <section className="max-w-2xl mx-auto px-6 py-16">
        <div className="border border-zinc-200 rounded-2xl p-8 flex flex-col gap-5">

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-zinc-700">Full Name</label>
              <input type="text" placeholder="John Doe" value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="border border-zinc-300 rounded-lg px-4 py-3 text-sm outline-none focus:border-blue-500" />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-zinc-700">Email</label>
              <input type="email" placeholder="you@example.com" value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="border border-zinc-300 rounded-lg px-4 py-3 text-sm outline-none focus:border-blue-500" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-zinc-700">Origin Country</label>
              <input type="text" placeholder="USA" value={form.origin}
                onChange={(e) => setForm({ ...form, origin: e.target.value })}
                className="border border-zinc-300 rounded-lg px-4 py-3 text-sm outline-none focus:border-blue-500" />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-zinc-700">Destination Country</label>
              <input type="text" placeholder="Germany" value={form.destination}
                onChange={(e) => setForm({ ...form, destination: e.target.value })}
                className="border border-zinc-300 rounded-lg px-4 py-3 text-sm outline-none focus:border-blue-500" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-zinc-700">Weight (kg)</label>
              <input type="number" placeholder="100" min="1" value={form.weight}
                onChange={(e) => setForm({ ...form, weight: e.target.value })}
                className="border border-zinc-300 rounded-lg px-4 py-3 text-sm outline-none focus:border-blue-500" />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-zinc-700">Service Type</label>
              <select value={form.serviceType} onChange={(e) => setForm({ ...form, serviceType: e.target.value })}
                className="border border-zinc-300 rounded-lg px-4 py-3 text-sm outline-none focus:border-blue-500 bg-white">
                {Object.keys(RATES).map((r) => <option key={r}>{r}</option>)}
              </select>
            </div>
          </div>

          <button onClick={calculate}
            className="bg-blue-700 text-white rounded-full py-3 text-sm font-medium hover:bg-blue-800 transition-colors">
            Calculate Estimate
          </button>

          {estimate !== null && (
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 text-center">
              <p className="text-sm text-zinc-500 mb-1">Estimated Cost</p>
              <p className="text-4xl font-bold text-blue-700">${estimate}</p>
              <p className="text-xs text-zinc-400 mt-1">{form.serviceType} · {form.weight}kg · {form.origin} → {form.destination}</p>
              <div className="flex gap-3 mt-5 justify-center">
                <button onClick={saveQuote} disabled={loading || saved}
                  className="px-5 py-2.5 rounded-full border border-zinc-300 text-sm text-zinc-700 hover:bg-zinc-50 transition-colors disabled:opacity-50">
                  {saved ? "✅ Saved" : loading ? "Saving..." : "Save Quote"}
                </button>
                <button onClick={handlePayment} disabled={payLoading}
                  className="px-5 py-2.5 rounded-full bg-blue-700 text-white text-sm hover:bg-blue-800 transition-colors disabled:opacity-50">
                  {payLoading ? "Redirecting..." : "Pay Now"}
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      <footer className="text-center text-sm text-zinc-400 py-8 border-t border-zinc-200">
        © {new Date().getFullYear()} TradeGlobal. All rights reserved.
      </footer>
    </main>
  );
}
