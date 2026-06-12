"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface User { id: string; name: string; email: string; role: string; }
interface Product { _id: string; name: string; category: string; hsCode: string; originCountry: string; pricePerUnit: number; currency: string; unit: string; status: string; createdAt: string; }
interface Trade { _id: string; productName: string; tradeType: string; quantity: number; unit: string; pricePerUnit: number; totalValue: number; currency: string; originCountry: string; destinationCountry: string; carrier: string; trackingId: string; status: string; shipmentDate: string; deliveryDate: string; createdAt: string; }

const statusColors: Record<string, string> = {
  delivered: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20",
  "in-transit": "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20",
  pending: "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20",
  cancelled: "bg-red-500/10 text-red-400 border border-red-500/20",
  active: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20",
  inactive: "bg-zinc-800 text-zinc-400 border border-zinc-700",
};

export default function UserDashboard() {
  const [user, setUser] = useState<User | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [trades, setTrades] = useState<Trade[]>([]);
  const [tab, setTab] = useState<"overview" | "products" | "history">("overview");
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [showAddTrade, setShowAddTrade] = useState(false);
  const [productForm, setProductForm] = useState({ name: "", category: "", hsCode: "", originCountry: "", pricePerUnit: "", currency: "USD", unit: "kg", description: "" });
  const [tradeForm, setTradeForm] = useState({ productName: "", tradeType: "export", quantity: "", unit: "kg", pricePerUnit: "", currency: "USD", originCountry: "", destinationCountry: "", carrier: "", trackingId: "", shipmentDate: "", status: "pending" });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("user");
    const token = localStorage.getItem("token");
    if (!stored || !token) { window.location.href = "/login"; return; }
    const u = JSON.parse(stored);
    setUser(u);
    fetchData(token);
  }, []);

  const fetchData = async (token: string) => {
    const headers = { Authorization: `Bearer ${token}` };
    const [pRes, tRes] = await Promise.all([
      fetch("/api/products", { headers }),
      fetch("/api/trades", { headers }),
    ]);
    const pData = await pRes.json();
    const tData = await tRes.json();
    if (pData.products) setProducts(pData.products);
    if (tData.trades) setTrades(tData.trades);
  };

  const addProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const token = localStorage.getItem("token");
    const res = await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ ...productForm, pricePerUnit: parseFloat(productForm.pricePerUnit) }),
    });
    const data = await res.json();
    if (data.product) { setProducts((p) => [data.product, ...p]); setShowAddProduct(false); setProductForm({ name: "", category: "", hsCode: "", originCountry: "", pricePerUnit: "", currency: "USD", unit: "kg", description: "" }); }
    setSaving(false);
  };

  const addTrade = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const token = localStorage.getItem("token");
    const qty = parseFloat(tradeForm.quantity);
    const price = parseFloat(tradeForm.pricePerUnit);
    const res = await fetch("/api/trades", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ ...tradeForm, quantity: qty, pricePerUnit: price, totalValue: qty * price }),
    });
    const data = await res.json();
    if (data.trade) { setTrades((t) => [data.trade, ...t]); setShowAddTrade(false); setTradeForm({ productName: "", tradeType: "export", quantity: "", unit: "kg", pricePerUnit: "", currency: "USD", originCountry: "", destinationCountry: "", carrier: "", trackingId: "", status: "pending", shipmentDate: "" }); }
    setSaving(false);
  };

  const handleLogout = () => { localStorage.removeItem("token"); localStorage.removeItem("user"); window.location.href = "/login"; };

  if (!user) return null;

  const totalValue = trades.reduce((s, t) => s + (t.totalValue || 0), 0);
  const exports = trades.filter((t) => t.tradeType === "export").length;
  const imports = trades.filter((t) => t.tradeType === "import").length;

  return (
    <main className="min-h-screen bg-transparent font-sans text-white">
      {/* Header */}
      <header className="bg-black/80 border-b border-white/10 px-6 md:px-10 py-4 flex justify-between items-center sticky top-0 z-10 shadow-lg backdrop-blur-md">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-lg flex items-center justify-center text-black font-extrabold text-sm shadow-[0_0_10px_rgba(6,182,212,0.4)]">TG</div>
          <span className="font-bold text-white group-hover:text-cyan-400 transition-colors">TradeGlobal</span>
        </Link>
        <div className="flex items-center gap-4">
          <span className="text-sm text-zinc-400 hidden sm:block">Welcome, <span className="font-semibold text-white">{user.name}</span></span>
          <div className="w-9 h-9 rounded-full bg-cyan-500 text-black flex items-center justify-center font-black text-sm shadow-[0_0_10px_rgba(6,182,212,0.3)]">{user.name[0].toUpperCase()}</div>
          <button onClick={handleLogout} className="text-sm text-red-400 hover:text-red-300 hover:underline cursor-pointer transition-colors">Logout</button>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 md:px-6 py-8">

        {/* Tabs */}
        <div className="flex gap-2 mb-8 bg-zinc-950/60 rounded-2xl p-1.5 border border-white/10 w-fit backdrop-blur-md">
          {(["overview", "products", "history"] as const).map((t) => (
            <button key={t} onClick={() => setTab(t)}
              className={`px-5 py-2 rounded-xl text-sm font-semibold transition-all capitalize cursor-pointer ${tab === t ? "bg-cyan-500 text-black shadow-[0_0_15px_rgba(6,182,212,0.3)]" : "text-zinc-400 hover:text-white"}`}>
              {t === "history" ? "Trade History" : t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>

        {/* OVERVIEW TAB */}
        {tab === "overview" && (
          <div className="flex flex-col gap-6">
            {/* Summary cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: "Total Products", value: products.length, icon: "📦", color: "text-cyan-400 glow-text-cyan" },
                { label: "Total Trades", value: trades.length, icon: "🔄", color: "text-purple-400" },
                { label: "Exports", value: exports, icon: "🚢", color: "text-emerald-400" },
                { label: "Imports", value: imports, icon: "📥", color: "text-amber-400" },
              ].map((c) => (
                <div key={c.label} className="bg-zinc-950/40 backdrop-blur-md rounded-2xl border border-white/10 p-5 shadow-xl">
                  <div className="flex justify-between items-start mb-3">
                    <span className="text-sm text-zinc-400 font-medium">{c.label}</span>
                    <span className="text-2xl filter drop-shadow-[0_0_5px_rgba(255,255,255,0.15)]">{c.icon}</span>
                  </div>
                  <p className={`text-3xl font-black ${c.color}`}>{c.value}</p>
                </div>
              ))}
            </div>

            <div className="bg-zinc-950/40 backdrop-blur-md rounded-2xl border border-white/10 p-5 flex items-center gap-4 shadow-xl">
              <span className="text-3xl">💰</span>
              <div>
                <p className="text-sm text-zinc-400 font-medium">Total Trade Value</p>
                <p className="text-3xl font-black text-cyan-400 glow-text-cyan">${totalValue.toLocaleString()}</p>
              </div>
            </div>

            {/* Recent trades */}
            <div className="bg-zinc-950/40 backdrop-blur-md rounded-2xl border border-white/10 overflow-hidden shadow-2xl">
              <div className="px-6 py-4 border-b border-white/10 flex justify-between items-center bg-zinc-950/20">
                <h3 className="font-bold text-white">Recent Trades</h3>
                <button onClick={() => setTab("history")} className="text-sm text-cyan-400 hover:underline hover:text-cyan-300 transition-colors cursor-pointer">View All →</button>
              </div>
              {trades.length === 0 ? (
                <div className="px-6 py-10 text-center text-zinc-500 text-sm">No trades yet. <button onClick={() => setTab("history")} className="text-cyan-400 hover:underline">Add your first trade</button></div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-zinc-950 text-zinc-400 text-left border-b border-white/10">
                      <tr>
                        <th className="px-6 py-3 font-semibold">Product</th>
                        <th className="px-6 py-3 font-semibold">Type</th>
                        <th className="px-6 py-3 font-semibold">Route</th>
                        <th className="px-6 py-3 font-semibold">Value</th>
                        <th className="px-6 py-3 font-semibold">Status</th>
                        <th className="px-6 py-3 font-semibold">Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {trades.slice(0, 5).map((t) => (
                        <tr key={t._id} className="hover:bg-white/5 transition-colors">
                          <td className="px-6 py-4 font-bold text-white">{t.productName}</td>
                          <td className="px-6 py-4"><span className={`px-2 py-1 rounded-full text-xs font-semibold ${t.tradeType === "export" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "bg-amber-500/10 text-amber-400 border border-amber-500/20"}`}>{t.tradeType}</span></td>
                          <td className="px-6 py-4 text-zinc-400">{t.originCountry} → {t.destinationCountry}</td>
                          <td className="px-6 py-4 font-extrabold text-cyan-400">${(t.totalValue || 0).toLocaleString()} <span className="text-[10px] text-zinc-500 font-normal">{t.currency}</span></td>
                          <td className="px-6 py-4"><span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[t.status] || ""}`}>{t.status}</span></td>
                          <td className="px-6 py-4 text-zinc-500">{new Date(t.createdAt).toLocaleDateString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* PRODUCTS TAB */}
        {tab === "products" && (
          <div className="flex flex-col gap-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold text-white">My Products</h2>
              <button onClick={() => setShowAddProduct(true)} className="bg-cyan-500 hover:bg-cyan-400 text-black text-sm font-bold px-5 py-2.5 rounded-full shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-colors cursor-pointer">+ Add Product</button>
            </div>
            {products.length === 0 ? (
              <div className="bg-zinc-950/40 backdrop-blur-md rounded-2xl border border-white/10 px-6 py-16 text-center">
                <div className="text-5xl mb-4">📦</div>
                <p className="font-bold text-white mb-2">No products yet</p>
                <p className="text-sm text-zinc-400 mb-6">Add the products you manufacture or trade internationally.</p>
                <button onClick={() => setShowAddProduct(true)} className="bg-cyan-500 hover:bg-cyan-400 text-black text-sm font-bold px-5 py-2.5 rounded-full shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-colors cursor-pointer">Add Your First Product</button>
              </div>
            ) : (
              <div className="bg-zinc-950/40 backdrop-blur-md rounded-2xl border border-white/10 overflow-hidden shadow-2xl">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-zinc-950 text-zinc-400 text-left border-b border-white/10">
                      <tr>
                        <th className="px-6 py-3 font-semibold">Product Name</th>
                        <th className="px-6 py-3 font-semibold">Category</th>
                        <th className="px-6 py-3 font-semibold">HS Code</th>
                        <th className="px-6 py-3 font-semibold">Origin</th>
                        <th className="px-6 py-3 font-semibold">Price / Unit</th>
                        <th className="px-6 py-3 font-semibold">Status</th>
                        <th className="px-6 py-3 font-semibold">Added On</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {products.map((p) => (
                        <tr key={p._id} className="hover:bg-white/5 transition-colors">
                          <td className="px-6 py-4 font-bold text-white">{p.name}</td>
                          <td className="px-6 py-4 text-zinc-400">{p.category}</td>
                          <td className="px-6 py-4 font-mono text-xs text-cyan-400">{p.hsCode}</td>
                          <td className="px-6 py-4 text-zinc-400">{p.originCountry}</td>
                          <td className="px-6 py-4 font-extrabold text-cyan-400">{p.pricePerUnit} {p.currency}/{p.unit}</td>
                          <td className="px-6 py-4"><span className={`px-2 py-1 rounded-full text-xs font-semibold ${statusColors[p.status]}`}>{p.status}</span></td>
                          <td className="px-6 py-4 text-zinc-500">{new Date(p.createdAt).toLocaleDateString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* HISTORY TAB */}
        {tab === "history" && (
          <div className="flex flex-col gap-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold text-white">Trade History</h2>
              <button onClick={() => setShowAddTrade(true)} className="bg-cyan-500 hover:bg-cyan-400 text-black text-sm font-bold px-5 py-2.5 rounded-full shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-colors cursor-pointer">+ New Trade</button>
            </div>
            {trades.length === 0 ? (
              <div className="bg-zinc-950/40 backdrop-blur-md rounded-2xl border border-white/10 px-6 py-16 text-center">
                <div className="text-5xl mb-4">🔄</div>
                <p className="font-bold text-white mb-2">No trade history yet</p>
                <p className="text-sm text-zinc-400 mb-6">Record your imports and exports to track your full trade history.</p>
                <button onClick={() => setShowAddTrade(true)} className="bg-cyan-500 hover:bg-cyan-400 text-black text-sm font-bold px-5 py-2.5 rounded-full shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-colors cursor-pointer">Record First Trade</button>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {trades.map((t) => (
                  <div key={t._id} className="bg-zinc-950/40 backdrop-blur-md rounded-2xl border border-white/10 p-6 hover:border-cyan-500/30 transition-all shadow-xl">
                    <div className="flex flex-wrap justify-between gap-4 mb-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-3">
                          <h3 className="font-bold text-white text-lg">{t.productName}</h3>
                          <span className={`px-2 py-1 rounded-full text-xs font-semibold ${t.tradeType === "export" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "bg-amber-500/10 text-amber-400 border border-amber-500/20"}`}>{t.tradeType.toUpperCase()}</span>
                          <span className={`px-2 py-1 rounded-full text-xs font-semibold ${statusColors[t.status]}`}>{t.status}</span>
                        </div>
                        <p className="text-sm text-zinc-400 mt-2">Tracking ID: <span className="font-mono font-bold text-cyan-400">{t.trackingId || "—"}</span></p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-black text-cyan-400 glow-text-cyan">${(t.totalValue || 0).toLocaleString()} <span className="text-xs font-normal text-zinc-500">{t.currency}</span></p>
                        <p className="text-xs text-zinc-400 mt-1">{t.quantity} {t.unit} @ {t.pricePerUnit} {t.currency}/{t.unit}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm border-t border-white/5 pt-4">
                      <div><p className="text-xs text-zinc-500">Origin</p><p className="font-semibold text-zinc-300 mt-1">{t.originCountry}</p></div>
                      <div><p className="text-xs text-zinc-500">Destination</p><p className="font-semibold text-zinc-300 mt-1">{t.destinationCountry}</p></div>
                      <div><p className="text-xs text-zinc-500">Carrier</p><p className="font-semibold text-zinc-300 mt-1">{t.carrier || "—"}</p></div>
                      <div><p className="text-xs text-zinc-500">Shipment Date</p><p className="font-semibold text-zinc-300 mt-1">{t.shipmentDate ? new Date(t.shipmentDate).toLocaleDateString() : "—"}</p></div>
                    </div>
                    <p className="text-[10px] text-zinc-650 text-zinc-500 mt-4 font-mono">Recorded on {new Date(t.createdAt).toLocaleString()}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Add Product Modal */}
      {showAddProduct && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 px-4">
          <div className="bg-zinc-950 border border-white/15 rounded-3xl shadow-[0_0_40px_rgba(6,182,212,0.15)] w-full max-w-lg p-8 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-white text-lg glow-text-cyan">Add New Product</h3>
              <button onClick={() => setShowAddProduct(false)} className="text-zinc-400 hover:text-white cursor-pointer text-xl font-bold">✕</button>
            </div>
            <form onSubmit={addProduct} className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1 col-span-2">
                  <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Product Name *</label>
                  <input required value={productForm.name} onChange={(e) => setProductForm({ ...productForm, name: e.target.value })} placeholder="e.g. Raw Cotton" className="border border-white/15 bg-zinc-950 text-white rounded-xl px-4 py-3 text-sm outline-none focus:border-cyan-500" />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Category</label>
                  <input value={productForm.category} onChange={(e) => setProductForm({ ...productForm, category: e.target.value })} placeholder="e.g. Textiles" className="border border-white/15 bg-zinc-950 text-white rounded-xl px-4 py-3 text-sm outline-none focus:border-cyan-500" />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">HS Code</label>
                  <input value={productForm.hsCode} onChange={(e) => setProductForm({ ...productForm, hsCode: e.target.value })} placeholder="e.g. 5201.00" className="border border-white/15 bg-zinc-950 text-white rounded-xl px-4 py-3 text-sm outline-none focus:border-cyan-500 font-mono" />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Origin Country</label>
                  <input value={productForm.originCountry} onChange={(e) => setProductForm({ ...productForm, originCountry: e.target.value })} placeholder="e.g. India" className="border border-white/15 bg-zinc-950 text-white rounded-xl px-4 py-3 text-sm outline-none focus:border-cyan-500" />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Unit</label>
                  <select value={productForm.unit} onChange={(e) => setProductForm({ ...productForm, unit: e.target.value })} className="border border-white/15 bg-zinc-950 text-white rounded-xl px-4 py-3 text-sm outline-none focus:border-cyan-500">
                    <option className="bg-zinc-950 text-white">kg</option>
                    <option className="bg-zinc-950 text-white">ton</option>
                    <option className="bg-zinc-950 text-white">piece</option>
                    <option className="bg-zinc-950 text-white">litre</option>
                    <option className="bg-zinc-950 text-white">box</option>
                    <option className="bg-zinc-950 text-white">container</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Price / Unit</label>
                  <input type="number" value={productForm.pricePerUnit} onChange={(e) => setProductForm({ ...productForm, pricePerUnit: e.target.value })} placeholder="0.00" className="border border-white/15 bg-zinc-950 text-white rounded-xl px-4 py-3 text-sm outline-none focus:border-cyan-500" />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Currency</label>
                  <select value={productForm.currency} onChange={(e) => setProductForm({ ...productForm, currency: e.target.value })} className="border border-white/15 bg-zinc-950 text-white rounded-xl px-4 py-3 text-sm outline-none focus:border-cyan-500">
                    <option className="bg-zinc-950 text-white">USD</option>
                    <option className="bg-zinc-950 text-white">EUR</option>
                    <option className="bg-zinc-950 text-white">GBP</option>
                    <option className="bg-zinc-950 text-white">INR</option>
                    <option className="bg-zinc-950 text-white">AED</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1 col-span-2">
                  <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Description</label>
                  <textarea value={productForm.description} onChange={(e) => setProductForm({ ...productForm, description: e.target.value })} placeholder="Brief product description..." rows={3} className="border border-white/15 bg-zinc-950 text-white rounded-xl px-4 py-3 text-sm outline-none focus:border-cyan-500 resize-none" />
                </div>
              </div>
              <div className="flex gap-3 mt-2">
                <button type="button" onClick={() => setShowAddProduct(false)} className="flex-1 border border-white/20 text-zinc-350 hover:bg-white/10 hover:text-white rounded-full py-3 text-sm font-semibold transition-all cursor-pointer">Cancel</button>
                <button type="submit" disabled={saving} className="flex-1 bg-cyan-500 hover:bg-cyan-400 text-black rounded-full py-3 text-sm font-bold shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all cursor-pointer">{saving ? "Saving..." : "Add Product"}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Trade Modal */}
      {showAddTrade && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 px-4">
          <div className="bg-zinc-950 border border-white/15 rounded-3xl shadow-[0_0_40px_rgba(6,182,212,0.15)] w-full max-w-lg p-8 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-white text-lg glow-text-cyan">Record New Trade</h3>
              <button onClick={() => setShowAddTrade(false)} className="text-zinc-400 hover:text-white cursor-pointer text-xl font-bold">✕</button>
            </div>
            <form onSubmit={addTrade} className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1 col-span-2">
                  <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Product Name *</label>
                  <input required value={tradeForm.productName} onChange={(e) => setTradeForm({ ...tradeForm, productName: e.target.value })} placeholder="e.g. Raw Cotton" className="border border-white/15 bg-zinc-950 text-white rounded-xl px-4 py-3 text-sm outline-none focus:border-cyan-500" />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Trade Type</label>
                  <select value={tradeForm.tradeType} onChange={(e) => setTradeForm({ ...tradeForm, tradeType: e.target.value })} className="border border-white/15 bg-zinc-950 text-white rounded-xl px-4 py-3 text-sm outline-none focus:border-cyan-500">
                    <option value="export" className="bg-zinc-950 text-white">Export</option>
                    <option value="import" className="bg-zinc-950 text-white">Import</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Status</label>
                  <select value={tradeForm.status} onChange={(e) => setTradeForm({ ...tradeForm, status: e.target.value })} className="border border-white/15 bg-zinc-950 text-white rounded-xl px-4 py-3 text-sm outline-none focus:border-cyan-500">
                    <option value="pending" className="bg-zinc-950 text-white">Pending</option>
                    <option value="in-transit" className="bg-zinc-950 text-white">In Transit</option>
                    <option value="delivered" className="bg-zinc-950 text-white">Delivered</option>
                    <option value="cancelled" className="bg-zinc-950 text-white">Cancelled</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Quantity</label>
                  <input type="number" required value={tradeForm.quantity} onChange={(e) => setTradeForm({ ...tradeForm, quantity: e.target.value })} placeholder="0" className="border border-white/15 bg-zinc-950 text-white rounded-xl px-4 py-3 text-sm outline-none focus:border-cyan-500" />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Unit</label>
                  <select value={tradeForm.unit} onChange={(e) => setTradeForm({ ...tradeForm, unit: e.target.value })} className="border border-white/15 bg-zinc-950 text-white rounded-xl px-4 py-3 text-sm outline-none focus:border-cyan-500">
                    <option className="bg-zinc-950 text-white">kg</option>
                    <option className="bg-zinc-950 text-white">ton</option>
                    <option className="bg-zinc-950 text-white">piece</option>
                    <option className="bg-zinc-950 text-white">litre</option>
                    <option className="bg-zinc-950 text-white">box</option>
                    <option className="bg-zinc-950 text-white">container</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Price / Unit</label>
                  <input type="number" required value={tradeForm.pricePerUnit} onChange={(e) => setTradeForm({ ...tradeForm, pricePerUnit: e.target.value })} placeholder="0.00" className="border border-white/15 bg-zinc-950 text-white rounded-xl px-4 py-3 text-sm outline-none focus:border-cyan-500" />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Currency</label>
                  <select value={tradeForm.currency} onChange={(e) => setTradeForm({ ...tradeForm, currency: e.target.value })} className="border border-white/15 bg-zinc-950 text-white rounded-xl px-4 py-3 text-sm outline-none focus:border-cyan-500">
                    <option className="bg-zinc-950 text-white">USD</option>
                    <option className="bg-zinc-950 text-white">EUR</option>
                    <option className="bg-zinc-950 text-white">GBP</option>
                    <option className="bg-zinc-950 text-white">INR</option>
                    <option className="bg-zinc-950 text-white">AED</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Origin Country</label>
                  <input required value={tradeForm.originCountry} onChange={(e) => setTradeForm({ ...tradeForm, originCountry: e.target.value })} placeholder="e.g. India" className="border border-white/15 bg-zinc-950 text-white rounded-xl px-4 py-3 text-sm outline-none focus:border-cyan-500" />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Destination Country</label>
                  <input required value={tradeForm.destinationCountry} onChange={(e) => setTradeForm({ ...tradeForm, destinationCountry: e.target.value })} placeholder="e.g. Germany" className="border border-white/15 bg-zinc-950 text-white rounded-xl px-4 py-3 text-sm outline-none focus:border-cyan-500" />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Carrier</label>
                  <input value={tradeForm.carrier} onChange={(e) => setTradeForm({ ...tradeForm, carrier: e.target.value })} placeholder="e.g. DHL" className="border border-white/15 bg-zinc-950 text-white rounded-xl px-4 py-3 text-sm outline-none focus:border-cyan-500" />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Tracking ID</label>
                  <input value={tradeForm.trackingId} onChange={(e) => setTradeForm({ ...tradeForm, trackingId: e.target.value })} placeholder="e.g. SHP-001" className="border border-white/15 bg-zinc-950 text-white rounded-xl px-4 py-3 text-sm outline-none focus:border-cyan-500 font-mono" />
                </div>
                <div className="flex flex-col gap-1 col-span-2">
                  <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Shipment Date</label>
                  <input type="date" value={tradeForm.shipmentDate} onChange={(e) => setTradeForm({ ...tradeForm, shipmentDate: e.target.value })} className="border border-white/15 bg-zinc-950 text-white rounded-xl px-4 py-3 text-sm outline-none focus:border-cyan-500" />
                </div>
              </div>
              <div className="flex gap-3 mt-2">
                <button type="button" onClick={() => setShowAddTrade(false)} className="flex-1 border border-white/20 text-zinc-350 hover:bg-white/10 hover:text-white rounded-full py-3 text-sm font-semibold transition-all cursor-pointer">Cancel</button>
                <button type="submit" disabled={saving} className="flex-1 bg-cyan-500 hover:bg-cyan-400 text-black rounded-full py-3 text-sm font-bold shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all cursor-pointer">{saving ? "Saving..." : "Record Trade"}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
