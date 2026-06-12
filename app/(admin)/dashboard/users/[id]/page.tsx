"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { use } from "react";

interface User { name: string; email: string; createdAt: string; role: string; }
interface Product { _id: string; name: string; category: string; hsCode: string; originCountry: string; pricePerUnit: number; currency: string; unit: string; status: string; createdAt: string; }
interface Trade { _id: string; productName: string; tradeType: string; quantity: number; unit: string; pricePerUnit: number; totalValue: number; currency: string; originCountry: string; destinationCountry: string; carrier: string; trackingId: string; status: string; shipmentDate: string; createdAt: string; }

const statusColors: Record<string, string> = {
  delivered: "bg-green-100 text-green-700",
  "in-transit": "bg-blue-100 text-blue-700",
  pending: "bg-yellow-100 text-yellow-700",
  cancelled: "bg-red-100 text-red-700",
  active: "bg-green-100 text-green-700",
  inactive: "bg-zinc-100 text-zinc-500",
};

export default function AdminUserDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [user, setUser] = useState<User | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [trades, setTrades] = useState<Trade[]>([]);
  const [tab, setTab] = useState<"products" | "trades">("products");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) { window.location.href = "/admin-login"; return; }
    fetch(`/api/admin/users/${id}`, { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => r.json())
      .then((d) => { setUser(d.user); setProducts(d.products || []); setTrades(d.trades || []); setLoading(false); });
  }, [id]);

  if (loading) return <div className="p-12 text-center text-zinc-400">Loading user details...</div>;
  if (!user) return <div className="p-12 text-center text-zinc-400">User not found.</div>;

  const totalValue = trades.reduce((s, t) => s + (t.totalValue || 0), 0);
  const exports = trades.filter((t) => t.tradeType === "export").length;
  const imports = trades.filter((t) => t.tradeType === "import").length;

  return (
    <div className="flex flex-col gap-6">
      {/* Back */}
      <Link href="/dashboard/users" className="text-sm text-blue-600 hover:underline w-fit">← Back to Users</Link>

      {/* User Profile Card */}
      <div className="bg-white rounded-2xl border border-zinc-200 p-6">
        <div className="flex items-start gap-5">
          <div className="w-16 h-16 rounded-2xl bg-blue-700 text-white flex items-center justify-center font-bold text-2xl shrink-0">
            {user.name?.[0]?.toUpperCase()}
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-zinc-800">{user.name}</h2>
            <p className="text-zinc-500 text-sm mt-1">{user.email}</p>
            <p className="text-xs text-zinc-400 mt-1">Joined {new Date(user.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</p>
          </div>
        </div>

        {/* Summary */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-6 border-t border-zinc-100">
          {[
            { label: "Products", value: products.length, icon: "📦", color: "text-blue-700" },
            { label: "Total Trades", value: trades.length, icon: "🔄", color: "text-purple-700" },
            { label: "Exports", value: exports, icon: "🚢", color: "text-green-700" },
            { label: "Imports", value: imports, icon: "📥", color: "text-orange-700" },
          ].map((c) => (
            <div key={c.label} className="text-center bg-zinc-50 rounded-xl py-4">
              <p className="text-xl mb-1">{c.icon}</p>
              <p className={`text-2xl font-bold ${c.color}`}>{c.value}</p>
              <p className="text-xs text-zinc-500 mt-1">{c.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-4 bg-blue-50 rounded-xl p-4 flex items-center justify-between">
          <span className="text-sm text-zinc-600 font-medium">Total Trade Value</span>
          <span className="text-xl font-bold text-blue-700">${totalValue.toLocaleString()} USD</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 bg-white rounded-2xl p-1.5 border border-zinc-200 w-fit">
        {(["products", "trades"] as const).map((t) => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-5 py-2 rounded-xl text-sm font-medium transition-colors capitalize ${tab === t ? "bg-blue-700 text-white" : "text-zinc-500 hover:text-zinc-800"}`}>
            {t === "trades" ? `Trade History (${trades.length})` : `Products (${products.length})`}
          </button>
        ))}
      </div>

      {/* Products Tab */}
      {tab === "products" && (
        products.length === 0 ? (
          <div className="bg-white rounded-2xl border border-zinc-200 p-12 text-center text-zinc-400 text-sm">This user has no products yet.</div>
        ) : (
          <div className="bg-white rounded-2xl border border-zinc-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-zinc-50 text-zinc-500 text-left">
                  <tr>
                    <th className="px-6 py-3 font-medium">Product Name</th>
                    <th className="px-6 py-3 font-medium">Category</th>
                    <th className="px-6 py-3 font-medium">HS Code</th>
                    <th className="px-6 py-3 font-medium">Origin</th>
                    <th className="px-6 py-3 font-medium">Price / Unit</th>
                    <th className="px-6 py-3 font-medium">Status</th>
                    <th className="px-6 py-3 font-medium">Added On</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100">
                  {products.map((p) => (
                    <tr key={p._id} className="hover:bg-zinc-50">
                      <td className="px-6 py-4 font-semibold text-zinc-800">{p.name}</td>
                      <td className="px-6 py-4 text-zinc-500">{p.category || "—"}</td>
                      <td className="px-6 py-4 font-mono text-xs text-zinc-500">{p.hsCode || "—"}</td>
                      <td className="px-6 py-4 text-zinc-500">{p.originCountry || "—"}</td>
                      <td className="px-6 py-4 font-semibold text-zinc-800">{p.pricePerUnit} {p.currency}/{p.unit}</td>
                      <td className="px-6 py-4"><span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[p.status]}`}>{p.status}</span></td>
                      <td className="px-6 py-4 text-zinc-400 text-xs">{new Date(p.createdAt).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )
      )}

      {/* Trades Tab */}
      {tab === "trades" && (
        trades.length === 0 ? (
          <div className="bg-white rounded-2xl border border-zinc-200 p-12 text-center text-zinc-400 text-sm">This user has no trade history yet.</div>
        ) : (
          <div className="flex flex-col gap-4">
            {trades.map((t) => (
              <div key={t._id} className="bg-white rounded-2xl border border-zinc-200 p-6">
                <div className="flex flex-wrap justify-between gap-4 mb-4">
                  <div>
                    <div className="flex items-center gap-3 flex-wrap">
                      <h3 className="font-bold text-zinc-800 text-lg">{t.productName}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${t.tradeType === "export" ? "bg-green-100 text-green-700" : "bg-orange-100 text-orange-700"}`}>{t.tradeType.toUpperCase()}</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[t.status]}`}>{t.status}</span>
                    </div>
                    <p className="text-sm text-zinc-500 mt-1">Tracking: <span className="font-mono font-medium text-zinc-700">{t.trackingId || "—"}</span></p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-zinc-800">${(t.totalValue || 0).toLocaleString()} <span className="text-sm font-normal text-zinc-400">{t.currency}</span></p>
                    <p className="text-xs text-zinc-400 mt-1">{t.quantity} {t.unit} @ {t.pricePerUnit} {t.currency}/{t.unit}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm border-t border-zinc-100 pt-4">
                  <div><p className="text-xs text-zinc-400">Origin</p><p className="font-medium text-zinc-700">{t.originCountry}</p></div>
                  <div><p className="text-xs text-zinc-400">Destination</p><p className="font-medium text-zinc-700">{t.destinationCountry}</p></div>
                  <div><p className="text-xs text-zinc-400">Carrier</p><p className="font-medium text-zinc-700">{t.carrier || "—"}</p></div>
                  <div><p className="text-xs text-zinc-400">Shipment Date</p><p className="font-medium text-zinc-700">{t.shipmentDate ? new Date(t.shipmentDate).toLocaleDateString() : "—"}</p></div>
                </div>
                <p className="text-xs text-zinc-400 mt-3">Recorded on {new Date(t.createdAt).toLocaleString()}</p>
              </div>
            ))}
          </div>
        )
      )}
    </div>
  );
}
