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

export default function AdminLoginPage() {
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
      if (user.role !== "admin") throw new Error("Access denied. This portal is for admins only.");
      if (user.email !== "dhinesh@gmail.com") throw new Error("Unauthorized admin email.");
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));
      setSuccess(true);
      setTimeout(() => (window.location.href = "/dashboard"), 1500);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Login failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-zinc-900 flex items-center justify-center px-4 font-sans">
      <div className="bg-zinc-800 rounded-2xl shadow-2xl w-full max-w-md p-8 border border-zinc-700">

        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 justify-center">
            <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold">TG</div>
            <span className="text-xl font-bold text-white">TradeGlobal</span>
          </Link>
          <p className="text-sm text-zinc-400 mt-2">Sign in to manage your platform</p>
          <span className="inline-block mt-2 bg-red-900/50 text-red-400 text-xs font-semibold px-3 py-1 rounded-full border border-red-800">
            🔒 Admin Portal
          </span>
        </div>

        {success && (
          <div className="bg-green-900/40 border border-green-700 text-green-400 text-sm rounded-xl px-4 py-3 mb-4 text-center">
            ✅ Welcome back, Admin! Redirecting to dashboard...
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-zinc-300">Admin Email</label>
            <input type="email" placeholder="dhinesh@gmail.com" required
              value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="bg-zinc-700 border border-zinc-600 text-white rounded-xl px-4 py-3 text-sm outline-none focus:border-blue-500 placeholder:text-zinc-500" />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-zinc-300">Password</label>
            <input type="password" placeholder="••••••••" required
              value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="bg-zinc-700 border border-zinc-600 text-white rounded-xl px-4 py-3 text-sm outline-none focus:border-blue-500 placeholder:text-zinc-500" />
          </div>

          {error && (
            <div className="bg-red-900/30 border border-red-700 text-red-400 text-xs rounded-lg px-3 py-2">
              ⚠️ {error}
            </div>
          )}

          <button type="submit" disabled={loading || success}
            className="bg-blue-600 text-white rounded-full py-3 text-sm font-semibold hover:bg-blue-700 transition-colors disabled:opacity-60 mt-1">
            {loading ? "Authenticating..." : "Access Dashboard"}
          </button>
        </form>

        <div className="mt-6 border-t border-zinc-700 pt-5 text-center">
          <p className="text-xs text-zinc-500">
            Not an admin?{" "}
            <Link href="/login" className="text-blue-400 font-medium hover:underline">User Login →</Link>
          </p>
        </div>

        {/* Security notice */}
        <div className="mt-4 bg-zinc-700/40 rounded-xl px-4 py-3 text-xs text-zinc-500 text-center">
          🛡️ This is a secure admin portal. Unauthorized access attempts are logged.
        </div>
      </div>
    </main>
  );
}
