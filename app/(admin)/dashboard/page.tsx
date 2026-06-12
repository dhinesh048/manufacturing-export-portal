"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface ProductRequest {
  id: string;
  name: string;
  category: string | null;
  status: string;
  createdAt: string;
  user: { name: string; email: string };
  declineReason?: string | null;
}

interface TradeItem {
  id: string;
  productName: string;
  totalValue: number | null;
  currency: string;
  createdAt: string;
  user: { name: string; email: string };
  product: { name: string } | null;
}

export default function DashboardPage() {
  const [pendingProducts, setPendingProducts] = useState<ProductRequest[]>([]);
  const [approvedProducts, setApprovedProducts] = useState<ProductRequest[]>([]);
  const [trades, setTrades] = useState<TradeItem[]>([]);
  const [sellerCount, setSellerCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      window.location.href = "/admin-login";
      return;
    }

    fetch("/api/admin/overview", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Unable to load admin overview.");
        setPendingProducts(data.pendingProducts);
        setApprovedProducts(data.approvedProducts);
        setTrades(data.trades);
        setSellerCount(data.sellerCount);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const approveProduct = async (id: string) => {
    const token = localStorage.getItem("token");
    if (!token) return;
    const res = await fetch(`/api/admin/products/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ action: "approve" }),
    });
    if (!res.ok) return;
    const data = await res.json();
    setPendingProducts((prev) => prev.filter((product) => product.id !== id));
    setApprovedProducts((prev) => [{ ...data.product, status: "approved" }, ...prev]);
  };

  const declineProduct = async (id: string) => {
    const token = localStorage.getItem("token");
    if (!token) return;
    const reason = window.prompt("Enter decline reason (optional):");
    const res = await fetch(`/api/admin/products/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ action: "decline", reason }),
    });
    if (!res.ok) return;
    const data = await res.json();
    setPendingProducts((prev) => prev.filter((product) => product.id !== id));
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm text-zinc-500">Admin overview</p>
          <h1 className="text-3xl font-bold text-zinc-900">Project summary and approvals</h1>
          <p className="mt-2 text-sm text-zinc-600">Review seller product requests, confirm approvals, and monitor trades across the marketplace.</p>
        </div>
        <div className="flex flex-col gap-3">
          <Link href="/"
            className="rounded-full bg-gray-600 hover:bg-gray-700 text-white px-6 py-2 text-sm font-semibold transition-colors text-center">
            ← Back to Home
          </Link>
          <div className="rounded-3xl border border-zinc-200 bg-white px-6 py-4 text-sm text-zinc-700">
            <p className="font-semibold text-zinc-900">Seller accounts</p>
            <p>{sellerCount}</p>
          </div>
        </div>
      </div>

      {error && <div className="rounded-3xl border border-red-200 bg-red-50 px-6 py-4 text-sm text-red-700">{error}</div>}
      {loading ? (
        <div className="rounded-3xl border border-dashed border-zinc-200 p-8 text-center text-zinc-500">Loading admin data…</div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-3xl border border-zinc-200 bg-white p-6">
              <p className="text-sm text-zinc-500">Pending product requests</p>
              <p className="mt-4 text-3xl font-semibold text-zinc-900">{pendingProducts.length}</p>
            </div>
            <div className="rounded-3xl border border-zinc-200 bg-white p-6">
              <p className="text-sm text-zinc-500">Approved products</p>
              <p className="mt-4 text-3xl font-semibold text-zinc-900">{approvedProducts.length}</p>
            </div>
            <div className="rounded-3xl border border-zinc-200 bg-white p-6">
              <p className="text-sm text-zinc-500">Recent trades</p>
              <p className="mt-4 text-3xl font-semibold text-zinc-900">{trades.length}</p>
            </div>
          </div>

          <div className="grid gap-8 xl:grid-cols-[0.9fr_1.1fr]">
            <section className="rounded-3xl border border-zinc-200 bg-white p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-zinc-900">Pending product approvals</h2>
              </div>
              {pendingProducts.length === 0 ? (
                <div className="rounded-3xl border border-dashed border-zinc-200 p-8 text-center text-zinc-500">No pending products at this time.</div>
              ) : (
                <div className="space-y-4">
                  {pendingProducts.map((product) => (
                    <div key={product.id} className="rounded-3xl border border-zinc-200 p-5">
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <p className="font-semibold text-zinc-900">{product.name}</p>
                          <p className="text-sm text-zinc-500">Seller: {product.user.name} • {product.user.email}</p>
                        </div>
                        <div className="flex gap-2">
                          <button onClick={() => approveProduct(product.id)}
                            className="rounded-full bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors">
                            Approve
                          </button>
                          <button onClick={() => declineProduct(product.id)}
                            className="rounded-full bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 transition-colors">
                            Decline
                          </button>
                        </div>
                      </div>
                      <div className="mt-3 text-sm text-zinc-600 grid gap-2 sm:grid-cols-3">
                        <span>Category: {product.category || "—"}</span>
                        <span>Status: {product.status}</span>
                        <span>Requested: {new Date(product.createdAt).toLocaleString()}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>

            <section className="rounded-3xl border border-zinc-200 bg-white p-6">
              <h2 className="text-xl font-semibold text-zinc-900 mb-4">Recent trade activity</h2>
              {trades.length === 0 ? (
                <div className="rounded-3xl border border-dashed border-zinc-200 p-8 text-center text-zinc-500">No trades yet.</div>
              ) : (
                <div className="space-y-4">
                  {trades.slice(0, 10).map((trade) => (
                    <div key={trade.id} className="rounded-3xl border border-zinc-200 p-4">
                      <p className="font-semibold text-zinc-900">{trade.product?.name || trade.productName}</p>
                      <p className="text-sm text-zinc-500">Buyer: {trade.user.name} • {trade.user.email}</p>
                      <div className="mt-3 text-sm text-zinc-600 grid gap-2 sm:grid-cols-3">
                        <span>Value: {trade.totalValue ? `${trade.totalValue} ${trade.currency}` : "N/A"}</span>
                        <span>Time: {new Date(trade.createdAt).toLocaleString()}</span>
                        <span>Product: {trade.productName}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        </>
      )}
    </div>
  );
}
