"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const LOGIN_MUTATION = `
  mutation Login($email: String!, $password: String!) {
    login(email: $email, password: $password) {
      token
      user { id name email role }
    }
  }
`;

export default function UserLoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [showForgot, setShowForgot] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotSent, setForgotSent] = useState(false);
  const [forgotError, setForgotError] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("remembered_credentials");
    if (saved) {
      const { email, password } = JSON.parse(saved);
      setForm({ email, password });
      setRemember(true);
    }
  }, []);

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
      if (user.role === "admin") throw new Error("Use the Admin Login portal instead.");
      if (user.role === "seller") throw new Error("Use the Seller Login portal instead.");
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));
      if (remember) localStorage.setItem("remembered_credentials", JSON.stringify({ email: form.email, password: form.password }));
      else localStorage.removeItem("remembered_credentials");
      setSuccess(true);
      setTimeout(() => (window.location.href = "/products"), 1500);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Login failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleForgot = (e: React.FormEvent) => {
    e.preventDefault();
    if (!forgotEmail.includes("@")) { setForgotError("Please enter a valid email."); return; }
    setForgotSent(true);
  };

  return (
    <main className="min-h-screen bg-blue-50 flex items-center justify-center px-4 font-sans">
      <div className="bg-white rounded-2xl shadow-md w-full max-w-md p-8">

        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 justify-center">
            <div className="w-9 h-9 bg-blue-700 rounded-xl flex items-center justify-center text-white font-bold">TG</div>
            <span className="text-xl font-bold text-zinc-800">TradeGlobal</span>
          </Link>
          <p className="text-sm text-zinc-500 mt-2">Sign in to your account</p>
          <span className="inline-block mt-2 bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full">User Portal</span>
        </div>

        {success && (
          <div className="bg-green-50 border border-green-200 text-green-700 text-sm rounded-xl px-4 py-3 mb-4 text-center">
            ✅ Login successful! Redirecting to your dashboard...
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-zinc-700">Email</label>
            <input type="email" placeholder="you@example.com" required
              value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="border border-zinc-300 rounded-xl px-4 py-3 text-sm outline-none focus:border-blue-500" />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-zinc-700">Password</label>
            <input type="password" placeholder="••••••••" required
              value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="border border-zinc-300 rounded-xl px-4 py-3 text-sm outline-none focus:border-blue-500" />
          </div>

          {error && <p className="text-xs text-red-500">{error}</p>}

          <div className="flex justify-between items-center">
            <label className="flex items-center gap-2 text-xs text-zinc-600 cursor-pointer">
              <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="w-3.5 h-3.5 accent-blue-600" />
              Remember me
            </label>
            <button type="button" onClick={() => { setShowForgot(true); setForgotSent(false); setForgotEmail(""); setForgotError(""); }}
              className="text-xs text-blue-600 hover:underline">Forgot password?</button>
          </div>

          <button type="submit" disabled={loading || success}
            className="bg-blue-700 text-white rounded-full py-3 text-sm font-semibold hover:bg-blue-800 transition-colors disabled:opacity-60">
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <div className="mt-6 border-t border-zinc-100 pt-5 flex flex-col gap-3 text-center">
          <p className="text-sm text-zinc-500">
            Don&apos;t have an account?{" "}
            <Link href="/signup" className="text-blue-600 font-medium hover:underline">Sign up</Link>
          </p>
          <p className="text-xs text-zinc-400">
            Are you an admin?{" "}
            <Link href="/admin-login" className="text-zinc-600 font-medium hover:underline">Admin Login →</Link>
          </p>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {showForgot && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm p-8">
            {forgotSent ? (
              <div className="text-center">
                <div className="text-4xl mb-4">📧</div>
                <h3 className="font-semibold text-zinc-800 mb-2">Check your email</h3>
                <p className="text-sm text-zinc-500 mb-6">We sent a reset link to <span className="font-medium text-zinc-700">{forgotEmail}</span></p>
                <button onClick={() => setShowForgot(false)} className="bg-blue-700 text-white rounded-full px-6 py-2.5 text-sm hover:bg-blue-800 transition-colors">Back to Login</button>
              </div>
            ) : (
              <>
                <h3 className="font-semibold text-zinc-800 mb-1">Reset your password</h3>
                <p className="text-sm text-zinc-500 mb-5">Enter your email and we&apos;ll send a reset link.</p>
                <form onSubmit={handleForgot} className="flex flex-col gap-4">
                  <input type="email" placeholder="you@example.com" required value={forgotEmail}
                    onChange={(e) => setForgotEmail(e.target.value)}
                    className="border border-zinc-300 rounded-xl px-4 py-3 text-sm outline-none focus:border-blue-500" />
                  {forgotError && <p className="text-xs text-red-500">{forgotError}</p>}
                  <div className="flex gap-3">
                    <button type="button" onClick={() => setShowForgot(false)}
                      className="flex-1 border border-zinc-300 rounded-full py-2.5 text-sm text-zinc-600 hover:bg-zinc-50 transition-colors">Cancel</button>
                    <button type="submit"
                      className="flex-1 bg-blue-700 text-white rounded-full py-2.5 text-sm hover:bg-blue-800 transition-colors">Send Link</button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
