"use client";

import { useState } from "react";
import Link from "next/link";

const LOGIN_MUTATION = `
  mutation Login($email: String!, $password: String!) {
    login(email: $email, password: $password) {
      token
      user { id name email role }
    }
  }
`;

export default function SellerLoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/graphql", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: LOGIN_MUTATION, variables: { email: form.email, password: form.password } }),
      });
      const { data, errors } = await res.json();
      if (errors) throw new Error(errors[0].message);
      const { token, user } = data.login;
      if (user.role !== "seller") throw new Error("Use the Seller Login portal only for seller accounts.");
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));
      setSuccess(true);
      setTimeout(() => (window.location.href = "/seller/dashboard"), 1500);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Login failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-green-50 flex items-center justify-center px-4 font-sans">
      <div className="bg-white rounded-2xl shadow-md w-full max-w-md p-8">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 justify-center">
            <div className="w-9 h-9 bg-emerald-600 rounded-xl flex items-center justify-center text-white font-bold">TG</div>
            <span className="text-xl font-bold text-zinc-800">TradeGlobal</span>
          </Link>
          <p className="text-sm text-zinc-500 mt-2">Sign in to the seller portal</p>
          <span className="inline-block mt-2 bg-emerald-100 text-emerald-800 text-xs font-semibold px-3 py-1 rounded-full">Seller Login</span>
        </div>

        {success && (
          <div className="bg-green-50 border border-green-200 text-green-700 text-sm rounded-xl px-4 py-3 mb-4 text-center">
            ✅ Seller login successful! Redirecting to your dashboard...
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-zinc-700">Email</label>
            <input
              type="email"
              placeholder="seller@example.com"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="border border-zinc-300 rounded-xl px-4 py-3 text-sm outline-none focus:border-emerald-500"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-zinc-700">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              required
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="border border-zinc-300 rounded-xl px-4 py-3 text-sm outline-none focus:border-emerald-500"
            />
          </div>

          {error && <p className="text-xs text-red-500">{error}</p>}

          <button
            type="submit"
            disabled={loading || success}
            className="bg-emerald-600 text-white rounded-full py-3 text-sm font-semibold hover:bg-emerald-700 transition-colors disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Sign in as Seller"}
          </button>
        </form>

        <div className="mt-6 border-t border-zinc-100 pt-5 text-center text-sm text-zinc-500">
          <p>
            Need a buyer account? <Link href="/login" className="text-emerald-600 font-medium hover:underline">Buyer Login →</Link>
          </p>
          <p className="mt-2">
            New to TradeGlobal? <Link href="/signup" className="text-emerald-600 font-medium hover:underline">Create account</Link>
          </p>
        </div>
      </div>
    </main>
  );
}
