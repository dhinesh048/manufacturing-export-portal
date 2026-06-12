"use client";

import { useEffect, useMemo, useState } from "react";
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
  status: string;
  createdAt: string;
  user: { name: string; email: string } | null;
}

export default function BuyerProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Checkout / Payment Modal States
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [checkoutQuantity, setCheckoutQuantity] = useState("1");
  const [destinationCountry, setDestinationCountry] = useState("");
  const [paymentForm, setPaymentForm] = useState({
    cardName: "",
    cardNumber: "",
    cardExpiry: "",
    cardCvv: ""
  });
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);
  const [checkoutError, setCheckoutError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) { window.location.href = "/login"; return; }
    loadProducts(token, search, sort);
  }, [search, sort]);

  const loadProducts = async (token: string, searchTerm: string, sortOrder: string) => {
    setLoading(true);
    setError("");
    const params = new URLSearchParams();
    if (searchTerm) params.set("search", searchTerm);
    if (sortOrder) params.set("sort", sortOrder);
    const res = await fetch(`/api/buyer/products?${params.toString()}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    if (res.ok) {
      setProducts(data.products || []);
    } else {
      setError(data.error || "Unable to load products.");
    }
    setLoading(false);
  };

  const sortedProducts = useMemo(() => {
    if (sort === "price_desc") {
      return [...products].sort((a, b) => (b.pricePerUnit || 0) - (a.pricePerUnit || 0));
    }
    if (sort === "price_asc") {
      return [...products].sort((a, b) => (a.pricePerUnit || 0) - (b.pricePerUnit || 0));
    }
    return products;
  }, [products, sort]);

  // Card formatting helpers
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length > 16) value = value.slice(0, 16);
    const formatted = value.replace(/(\d{4})(?=\d)/g, "$1 ");
    setPaymentForm({ ...paymentForm, cardNumber: formatted });
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length > 4) value = value.slice(0, 4);
    if (value.length > 2) {
      value = `${value.slice(0, 2)}/${value.slice(2)}`;
    }
    setPaymentForm({ ...paymentForm, cardExpiry: value });
  };

  const handleCvvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, 4);
    setPaymentForm({ ...paymentForm, cardCvv: value });
  };

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProduct) return;
    setCheckoutError("");
    
    const qty = parseFloat(checkoutQuantity);
    if (isNaN(qty) || qty <= 0) {
      setCheckoutError("Please enter a valid quantity.");
      return;
    }

    if (!paymentForm.cardName || !paymentForm.cardNumber || !paymentForm.cardExpiry || !paymentForm.cardCvv) {
      setCheckoutError("Please fill out all payment details.");
      return;
    }

    if (!destinationCountry) {
      setCheckoutError("Please specify the destination country.");
      return;
    }

    setCheckoutLoading(true);
    try {
      const token = localStorage.getItem("token");
      const totalVal = qty * (selectedProduct.pricePerUnit || 0);
      const tracking = `TG-${Math.floor(100000 + Math.random() * 900000)}`;

      const res = await fetch("/api/trades", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          productName: selectedProduct.name,
          tradeType: "import",
          quantity: qty,
          unit: selectedProduct.unit,
          pricePerUnit: selectedProduct.pricePerUnit,
          totalValue: totalVal,
          currency: selectedProduct.currency,
          originCountry: selectedProduct.originCountry,
          destinationCountry: destinationCountry,
          carrier: "Standard Logistics",
          trackingId: tracking,
          status: "pending",
          shipmentDate: new Date().toISOString()
        })
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || "Failed to process the purchase.");
      }

      setCheckoutSuccess(true);
    } catch (err: any) {
      setCheckoutError(err.message || "An error occurred during payment processing.");
    } finally {
      setCheckoutLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-transparent font-sans text-white">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-10">
          <div>
            <p className="text-sm text-cyan-400 font-mono tracking-wider uppercase">Buyer Marketplace</p>
            <h1 className="text-3xl font-extrabold text-white tracking-tight glow-text-cyan">Browse approved products</h1>
            <p className="mt-2 text-sm text-zinc-400">Search for products by name and sort the catalog by price or newest listings.</p>
          </div>
          <div className="flex gap-3">
            <Link href="/user/dashboard" className="rounded-full border border-white/20 px-4 py-2 text-sm text-zinc-300 hover:bg-white/10 hover:text-white transition-all font-medium">My Dashboard</Link>
            <Link href="/seller-login" className="rounded-full border border-white/20 px-4 py-2 text-sm text-zinc-300 hover:bg-white/10 hover:text-white transition-all font-medium">Seller Login</Link>
            <Link href="/admin-login" className="rounded-full bg-cyan-500 text-black font-semibold px-4 py-2 text-sm hover:bg-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all">Admin</Link>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
          <section className="bg-zinc-950/40 backdrop-blur-md rounded-3xl border border-white/10 p-8 shadow-2xl">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex-1">
                <label className="block text-sm font-semibold text-zinc-300">Search products</label>
                <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by product name"
                  className="mt-2 w-full rounded-2xl border border-white/10 bg-zinc-950/60 px-4 py-3 text-sm text-white outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20" />
              </div>
              <div className="w-full sm:w-64">
                <label className="block text-sm font-semibold text-zinc-300">Sort by</label>
                <select value={sort} onChange={(e) => setSort(e.target.value)}
                  className="mt-2 w-full rounded-2xl border border-white/10 bg-zinc-950/60 px-4 py-3 text-sm text-white outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20">
                  <option value="newest" className="bg-zinc-950 text-white">Newest</option>
                  <option value="price_desc" className="bg-zinc-950 text-white">Price: high to low</option>
                  <option value="price_asc" className="bg-zinc-950 text-white">Price: low to high</option>
                </select>
              </div>
            </div>

            <div className="mt-8 space-y-4">
              {loading ? (
                <div className="rounded-3xl border border-dashed border-white/10 p-8 text-center text-zinc-500">Loading products…</div>
              ) : error ? (
                <div className="rounded-3xl border border-red-500/20 bg-red-950/20 p-6 text-red-400">{error}</div>
              ) : sortedProducts.length === 0 ? (
                <div className="rounded-3xl border border-dashed border-white/10 p-8 text-center text-zinc-500">No approved products found.</div>
              ) : (
                sortedProducts.map((product) => (
                  <div key={product.id} className="rounded-3xl border border-white/5 bg-zinc-950/20 p-6 hover:border-cyan-500/30 hover:bg-zinc-950/40 transition-all">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                      <div>
                        <h2 className="text-xl font-bold text-white">{product.name}</h2>
                        <p className="mt-2 text-sm text-zinc-400">{product.description || "No description available."}</p>
                        <p className="mt-3 text-xs text-zinc-500">Seller: {product.user?.name || "Unknown seller"}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-black text-cyan-400 glow-text-cyan">{product.pricePerUnit ? `${product.pricePerUnit} ${product.currency}` : "Price unavailable"}</p>
                        <p className="text-xs text-zinc-500 mt-1">{new Date(product.createdAt).toLocaleString()}</p>
                      </div>
                    </div>
                    <div className="mt-4 grid gap-3 sm:grid-cols-3 text-sm text-zinc-400 border-t border-white/5 pt-4">
                      <span>Category: {product.category || "—"}</span>
                      <span>Origin: {product.originCountry || "—"}</span>
                      <span>Unit: {product.unit || "—"}</span>
                    </div>
                    <div className="mt-6 pt-4 border-t border-white/5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <span className="text-xs text-zinc-500">Product ID: {product.id}</span>
                      <button
                        onClick={() => {
                          setSelectedProduct(product);
                          setCheckoutQuantity("1");
                          setDestinationCountry("");
                          setPaymentForm({ cardName: "", cardNumber: "", cardExpiry: "", cardCvv: "" });
                          setCheckoutSuccess(false);
                          setCheckoutError("");
                        }}
                        className="w-full sm:w-auto bg-cyan-500 hover:bg-cyan-400 text-black rounded-full px-8 py-2.5 text-sm font-bold shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all cursor-pointer"
                      >
                        Buy Now
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>

          <aside className="bg-zinc-950/40 backdrop-blur-md rounded-3xl border border-white/10 p-8 shadow-2xl h-fit">
            <h2 className="text-xl font-bold text-white mb-4 glow-text-cyan">Buyer tips</h2>
            <ul className="space-y-3 text-sm text-zinc-400 list-disc list-inside leading-relaxed">
              <li>Search products by name or HS code for faster results.</li>
              <li>Sort by price to compare seller offers quickly.</li>
              <li>Only approved products are shown here after admin review.</li>
              <li>If you are a seller, submit products through the seller portal.</li>
            </ul>
          </aside>
        </div>
      </div>

      {/* Premium Payment / Checkout Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-zinc-950 border border-white/15 rounded-3xl shadow-[0_0_50px_rgba(0,242,254,0.15)] w-full max-w-xl p-8 overflow-y-auto max-h-[90vh] relative flex flex-col gap-6">
            
            {/* Close Button */}
            {!checkoutSuccess && (
              <button 
                onClick={() => setSelectedProduct(null)}
                className="absolute top-6 right-6 text-zinc-400 hover:text-white text-xl font-bold p-2 transition-colors cursor-pointer"
              >
                ✕
              </button>
            )}

            {checkoutSuccess ? (
              <div className="text-center py-10 flex flex-col items-center gap-6">
                <div className="w-20 h-20 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 rounded-full flex items-center justify-center text-4xl shadow-inner animate-bounce">
                  ✓
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">Payment Successful!</h3>
                  <p className="text-sm text-zinc-450 mt-2">
                    Your order for <span className="font-semibold text-white">{selectedProduct.name}</span> has been confirmed.
                  </p>
                  <p className="text-xs text-zinc-500 mt-1">
                    The transaction has been successfully recorded in your trade history.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 w-full mt-4">
                  <Link 
                    href="/user/dashboard" 
                    className="flex-1 bg-cyan-500 hover:bg-cyan-400 text-black text-sm font-bold rounded-full py-3 shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all text-center"
                  >
                    Go to Dashboard
                  </Link>
                  <button 
                    onClick={() => setSelectedProduct(null)}
                    className="flex-1 border border-white/20 text-zinc-350 hover:bg-white/10 hover:text-white text-sm font-semibold rounded-full py-3 transition-all cursor-pointer"
                  >
                    Continue Shopping
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleCheckoutSubmit} className="flex flex-col gap-6">
                <div>
                  <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest bg-cyan-950/50 border border-cyan-500/20 px-3 py-1 rounded-full">Secure Checkout</span>
                  <h3 className="text-2xl font-extrabold text-white mt-4">{selectedProduct.name}</h3>
                  <p className="text-sm text-zinc-400 mt-1">Provided by {selectedProduct.user?.name || "Unknown seller"}</p>
                </div>

                {/* Price & Quantity Section */}
                <div className="bg-zinc-900/40 rounded-2xl p-5 border border-white/10 grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Price per Unit</label>
                    <p className="text-lg font-bold text-white mt-1">
                      {selectedProduct.pricePerUnit} {selectedProduct.currency} / {selectedProduct.unit || "unit"}
                    </p>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider block">Quantity ({selectedProduct.unit || "units"})</label>
                    <input 
                      type="number" 
                      min="1" 
                      required
                      value={checkoutQuantity} 
                      onChange={(e) => setCheckoutQuantity(e.target.value)} 
                      className="border border-white/15 rounded-xl px-3 py-1.5 text-sm w-full mt-1 bg-zinc-950 text-white focus:border-cyan-500 outline-none" 
                    />
                  </div>
                  <div className="col-span-2 pt-3 border-t border-white/5 flex justify-between items-center">
                    <span className="font-semibold text-zinc-300">Total Value:</span>
                    <span className="text-xl font-black text-cyan-400 glow-text-cyan">
                      {(parseFloat(checkoutQuantity) || 0) * (selectedProduct.pricePerUnit || 0)} {selectedProduct.currency}
                    </span>
                  </div>
                </div>

                {/* Destination Details */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Destination Country *</label>
                  <input 
                    type="text" 
                    required 
                    placeholder="e.g. Germany, USA, India" 
                    value={destinationCountry}
                    onChange={(e) => setDestinationCountry(e.target.value)}
                    className="border border-white/15 bg-zinc-950 text-white rounded-xl px-4 py-3 text-sm outline-none focus:border-cyan-500" 
                  />
                </div>

                {/* Interactive Glassmorphic Card Preview */}
                <div className="w-full bg-gradient-to-br from-cyan-900/60 to-zinc-950 border border-white/15 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden flex flex-col justify-between h-44">
                  {/* Card Background Accents */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-400/5 rounded-full blur-2xl -mr-10 -mt-10"></div>
                  <div className="absolute bottom-0 left-0 w-24 h-24 bg-cyan-550/10 rounded-full blur-xl -ml-6 -mb-6"></div>

                  <div className="flex justify-between items-start">
                    <span className="text-sm font-extrabold tracking-widest text-cyan-400">TradeGlobal Pay</span>
                    <div className="text-2xl">💳</div>
                  </div>

                  <div className="my-2">
                    <p className="text-lg font-mono tracking-widest text-cyan-100">
                      {paymentForm.cardNumber || "•••• •••• •••• ••••"}
                    </p>
                  </div>

                  <div className="flex justify-between items-end text-xs">
                    <div>
                      <span className="text-[10px] text-zinc-400 uppercase block tracking-wider">Cardholder</span>
                      <span className="font-semibold tracking-wide uppercase truncate max-w-[150px] inline-block text-white">
                        {paymentForm.cardName || "Full Name"}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-zinc-400 uppercase block tracking-wider">Expires</span>
                      <span className="font-semibold tracking-wide text-white">
                        {paymentForm.cardExpiry || "MM/YY"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Payment Fields */}
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Cardholder Name</label>
                    <input 
                      type="text" 
                      required 
                      placeholder="John Doe" 
                      value={paymentForm.cardName}
                      onChange={(e) => setPaymentForm({ ...paymentForm, cardName: e.target.value })}
                      className="border border-white/15 bg-zinc-950 text-white rounded-xl px-4 py-3 text-sm outline-none focus:border-cyan-500" 
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Card Number</label>
                    <input 
                      type="text" 
                      required 
                      placeholder="0000 0000 0000 0000" 
                      value={paymentForm.cardNumber}
                      onChange={handleCardNumberChange}
                      className="border border-white/15 bg-zinc-950 text-white rounded-xl px-4 py-3 text-sm outline-none focus:border-cyan-500 font-mono" 
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Expiration Date</label>
                      <input 
                        type="text" 
                        required 
                        placeholder="MM/YY" 
                        value={paymentForm.cardExpiry}
                        onChange={handleExpiryChange}
                        className="border border-white/15 bg-zinc-950 text-white rounded-xl px-4 py-3 text-sm outline-none focus:border-cyan-500" 
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">CVV</label>
                      <input 
                        type="password" 
                        required 
                        maxLength={4}
                        placeholder="•••" 
                        value={paymentForm.cardCvv}
                        onChange={handleCvvChange}
                        className="border border-white/15 bg-zinc-950 text-white rounded-xl px-4 py-3 text-sm outline-none focus:border-cyan-500 font-mono" 
                      />
                    </div>
                  </div>
                </div>

                {checkoutError && (
                  <p className="text-xs text-red-400 bg-red-950/20 border border-red-500/20 rounded-xl px-4 py-2.5">
                    {checkoutError}
                  </p>
                )}

                <div className="flex gap-3 mt-2">
                  <button 
                    type="button" 
                    onClick={() => setSelectedProduct(null)} 
                    className="flex-1 border border-white/20 rounded-full py-3.5 text-sm text-zinc-350 hover:bg-white/10 hover:text-white font-semibold transition-all cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    disabled={checkoutLoading} 
                    className="flex-1 bg-cyan-500 hover:bg-cyan-400 text-black rounded-full py-3.5 text-sm font-bold shadow-[0_0_15px_rgba(6,182,212,0.4)] disabled:opacity-60 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {checkoutLoading ? (
                      <>
                        <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></span>
                        Processing...
                      </>
                    ) : "Confirm & Pay"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
