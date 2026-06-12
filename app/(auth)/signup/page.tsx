"use client";

import { useState } from "react";
import Link from "next/link";

const REGISTER_MUTATION = `
  mutation Register($name: String!, $email: String!, $password: String!, $role: String!) {
    register(name: $name, email: $email, password: $password, role: $role) {
      token
      user { id name email role }
    }
  }
`;

export default function SignupPage() {
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "", role: "buyer" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (form.password !== form.confirm) { setError("Passwords do not match."); return; }
    setLoading(true);
    try {
      const res = await fetch("/api/graphql", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: REGISTER_MUTATION, variables: { name: form.name, email: form.email, password: form.password, role: form.role } }),
      });
      const { data, errors } = await res.json();
      if (errors) throw new Error(errors[0].message);
      localStorage.setItem("token", data.register.token);
      localStorage.setItem("user", JSON.stringify(data.register.user));
      setSuccess(true);
      const redirect = form.role === "seller" ? "/seller/dashboard" : "/products";
      setTimeout(() => (window.location.href = redirect), 1500);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Registration failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-blue-50 flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-md w-full max-w-md p-8">

        <div className="text-center mb-8">
          <Link href="/" className="text-2xl font-bold text-blue-700">TradeGlobal</Link>
          <p className="text-sm text-zinc-500 mt-1">Create your account</p>
        </div>

        {success && (
          <div className="bg-green-50 border border-green-200 text-green-700 text-sm rounded-lg px-4 py-3 mb-4 text-center">
            ✅ Account created! Redirecting to your dashboard...
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-zinc-700">Full Name</label>
            <input type="text" placeholder="John Doe" required
              value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="border border-zinc-300 rounded-lg px-4 py-3 text-sm outline-none focus:border-blue-500"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-zinc-700">Email</label>
            <input type="email" placeholder="you@example.com" required
              value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="border border-zinc-300 rounded-lg px-4 py-3 text-sm outline-none focus:border-blue-500"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-zinc-700">Account Type</label>
            <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}
              className="border border-zinc-300 rounded-lg px-4 py-3 text-sm outline-none focus:border-blue-500 bg-white">
              <option value="buyer">Buyer</option>
              <option value="seller">Seller</option>
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-zinc-700">Password</label>
            <input type="password" placeholder="••••••••" required
              value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="border border-zinc-300 rounded-lg px-4 py-3 text-sm outline-none focus:border-blue-500"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-zinc-700">Confirm Password</label>
            <input type="password" placeholder="••••••••" required
              value={form.confirm} onChange={(e) => setForm({ ...form, confirm: e.target.value })}
              className="border border-zinc-300 rounded-lg px-4 py-3 text-sm outline-none focus:border-blue-500"
            />
          </div>

          {error && <p className="text-xs text-red-500">{error}</p>}

          <button type="submit" disabled={loading || success}
            className="bg-blue-700 text-white rounded-full py-3 text-sm font-medium hover:bg-blue-800 transition-colors disabled:opacity-60">
            {loading ? "Creating account..." : "Create Account"}
          </button>
        </form>

        <p className="text-center text-sm text-zinc-500 mt-6">
          Already have an account?{" "}
          <Link href="/login" className="text-blue-600 font-medium hover:underline">Sign in</Link>
        </p>
      </div>
    </main>
  );
}
