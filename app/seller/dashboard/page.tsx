"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Product {
  id: string;
  name: string;
  category: string | null;
  hsCode: string | null;
  originCountry: string | null;
  pricePerUnit: number | null;
  currency: string;
  unit: string | null;
  description: string | null;
  quantity?: number | null;
  declineReason?: string | null;
  status: string;
  createdAt: string;
}

export default function SellerDashboardPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [form, setForm] = useState({ name: "", category: "Electronics", hsCode: "", originCountry: "USA", pricePerUnit: "", quantity: "", currency: "USD", unit: "kg", description: "" });
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const categories = ["Electronics", "Machinery", "Textiles", "Chemicals", "Food & Beverages", "Metals & Minerals", "Automotive", "Pharmaceuticals", "Other"];
  const countries = ["USA", "China", "India", "Germany", "Japan", "UK", "France", "Canada", "Mexico", "Brazil", "South Korea", "Italy", "Spain", "Australia", "Other"];

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) { window.location.href = "/seller-login"; return; }
    fetchProducts(token);
  }, []);

  const fetchProducts = async (token: string) => {
    setLoading(true);
    const res = await fetch("/api/products", {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    if (res.ok) setProducts(data.products || []);
    else setMessage(data.error || "Failed to load products.");
    setLoading(false);
  };

  const submitProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");
    try {
      const token = localStorage.getItem("token");
      if (!token) { window.location.href = "/seller-login"; return; }
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ ...form, pricePerUnit: Number(form.pricePerUnit), quantity: Number(form.quantity) }),
      });

      let data: any = null;
      try {
        data = await res.json();
      } catch (err) {
        console.error('Failed to parse response JSON', err);
      }

      if (res.ok) {
        setProducts((prev) => [data.product, ...prev]);
        setForm({ name: "", category: "Electronics", hsCode: "", originCountry: "USA", pricePerUnit: "", quantity: "", currency: "USD", unit: "kg", description: "" });
        setMessage("Product request submitted and is pending admin approval.");
      } else {
        const errMsg = data?.error || `Failed to submit product (status ${res.status})`;
        console.error('Product submit error:', errMsg, data);
        setMessage(errMsg);
      }
    } catch (err: unknown) {
      console.error('Unexpected submit error', err);
      setMessage(err instanceof Error ? err.message : 'Submission failed.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-100 font-sans">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-10">
          <div>
            <p className="text-sm text-zinc-500">Seller Dashboard</p>
            <h1 className="text-3xl font-bold text-zinc-900">Manage your product requests</h1>
            <p className="mt-2 text-sm text-zinc-600">Submit new offers and track approval status from the admin.</p>
          </div>
          <div className="flex gap-3">
            <Link href="/products" className="rounded-full border border-zinc-300 px-4 py-2 text-sm text-zinc-700 hover:bg-zinc-200">Browse Buyer View</Link>
            <Link href="/admin-login" className="rounded-full bg-blue-700 text-white px-4 py-2 text-sm hover:bg-blue-800">Admin</Link>
          </div>
        </div>

        {message && <div className="mb-6 rounded-2xl bg-white border border-zinc-200 p-4 text-sm text-zinc-700">{message}</div>}

        <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
          <section className="bg-white rounded-3xl border border-zinc-200 p-8 shadow-sm">
            <h2 className="text-xl font-semibold text-zinc-900 mb-4">Add a new product request</h2>
            <form className="space-y-4" onSubmit={submitProduct}>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm text-zinc-700">
                  Name
                  <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="mt-2 w-full rounded-2xl border border-zinc-300 px-4 py-3 text-sm outline-none focus:border-blue-500" />
                </label>
                <label className="block text-sm text-zinc-700">
                  Category
                  <select required value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="mt-2 w-full rounded-2xl border border-zinc-300 px-4 py-3 text-sm outline-none focus:border-blue-500 bg-white">
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </label>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm text-zinc-700">
                  HS Code
                  <input type="text" value={form.hsCode} onChange={(e) => setForm({ ...form, hsCode: e.target.value })}
                    className="mt-2 w-full rounded-2xl border border-zinc-300 px-4 py-3 text-sm outline-none focus:border-blue-500" />
                </label>
                <label className="block text-sm text-zinc-700">
                  Origin Country
                  <select required value={form.originCountry} onChange={(e) => setForm({ ...form, originCountry: e.target.value })}
                    className="mt-2 w-full rounded-2xl border border-zinc-300 px-4 py-3 text-sm outline-none focus:border-blue-500 bg-white">
                    {countries.map((country) => (
                      <option key={country} value={country}>{country}</option>
                    ))}
                  </select>
                </label>
              </div>
              <div className="grid gap-4 sm:grid-cols-4">
                <label className="block text-sm text-zinc-700">
                  Quantity
                  <input type="number" min="0" step="0.01" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                    className="mt-2 w-full rounded-2xl border border-zinc-300 px-4 py-3 text-sm outline-none focus:border-blue-500" />
                </label>
                <label className="block text-sm text-zinc-700">
                  Unit
                  <input type="text" value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })}
                    className="mt-2 w-full rounded-2xl border border-zinc-300 px-4 py-3 text-sm outline-none focus:border-blue-500" />
                </label>
                <label className="block text-sm text-zinc-700">
                  Price per unit
                  <input type="number" min="0" step="0.01" value={form.pricePerUnit} onChange={(e) => setForm({ ...form, pricePerUnit: e.target.value })}
                    className="mt-2 w-full rounded-2xl border border-zinc-300 px-4 py-3 text-sm outline-none focus:border-blue-500" />
                </label>
                <label className="block text-sm text-zinc-700">
                  Currency
                  <select value={form.currency} onChange={(e) => setForm({ ...form, currency: e.target.value })}
                    className="mt-2 w-full rounded-2xl border border-zinc-300 px-4 py-3 text-sm outline-none focus:border-blue-500 bg-white">
                    <option value="USD">USD</option>
                    <option value="EUR">EUR</option>
                    <option value="GBP">GBP</option>
                  </select>
                </label>
              </div>
              <label className="block text-sm text-zinc-700">
                Description
                <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={4}
                  className="mt-2 w-full rounded-2xl border border-zinc-300 bg-white px-4 py-3 text-sm text-zinc-900 outline-none focus:border-blue-500" />
              </label>
              <button type="submit" disabled={saving}
                className="mt-2 inline-flex items-center justify-center rounded-full bg-blue-700 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-800 transition-colors disabled:opacity-60">
                {saving ? "Submitting..." : "Request approval"}
              </button>
            </form>
          </section>

          <section className="bg-white rounded-3xl border border-zinc-200 p-8 shadow-sm">
            <h2 className="text-xl font-semibold text-zinc-900 mb-4">Your product requests</h2>
            {loading ? (
              <p className="text-sm text-zinc-500">Loading products...</p>
            ) : products.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-zinc-200 p-8 text-center text-zinc-500">No requests yet. Submit a product to send it to admin for approval.</div>
            ) : (
              <div className="space-y-4">
                {products.map((product) => (
                  <div key={product.id} className="rounded-3xl border border-zinc-200 p-4">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <div>
                        <p className="font-semibold text-zinc-900">{product.name}</p>
                        <p className="text-sm text-zinc-500">{product.category || "Unspecified category"}</p>
                      </div>
                      <div className="text-sm text-zinc-600">{new Date(product.createdAt).toLocaleString()}</div>
                    </div>
                    <div className="mt-3 grid gap-2 sm:grid-cols-2 text-sm text-zinc-600">
                      <span>Price: {product.pricePerUnit ? `${product.pricePerUnit} ${product.currency}` : "N/A"}</span>
                      <span>Status: <strong className={product.status === "approved" ? "text-emerald-700" : product.status === "pending" ? "text-amber-700" : "text-red-700"}>{product.status}</strong></span>
                      <span>Unit: {product.unit || "-"}</span>
                      <span>Origin: {product.originCountry || "-"}</span>
                      {product.status === "declined" && (
                        <div className="mt-2 col-span-full rounded-lg bg-red-50 border border-red-100 p-3 text-sm text-red-800">
                          <strong>Decline reason:</strong> {product.declineReason || "(no reason provided)"}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
