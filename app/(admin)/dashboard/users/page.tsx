"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface UserRow { _id: string; name: string; email: string; createdAt: string; productCount: number; tradeCount: number; lastActivity: string; }

export default function AdminUsersPage() {
  const [users, setUsers] = useState<UserRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) { window.location.href = "/admin-login"; return; }
    fetch("/api/admin/users", { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => r.json())
      .then((d) => { if (d.users) setUsers(d.users); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const filtered = users.filter((u) =>
    u.name?.toLowerCase().includes(search.toLowerCase()) ||
    u.email?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-zinc-800">All Users</h2>
          <p className="text-sm text-zinc-500 mt-1">{users.length} registered users</p>
        </div>
        <input type="text" placeholder="Search by name or email..." value={search} onChange={(e) => setSearch(e.target.value)}
          className="border border-zinc-300 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-blue-500 w-full sm:w-72" />
      </div>

      {loading ? (
        <div className="bg-white rounded-2xl border border-zinc-200 p-12 text-center text-zinc-400 text-sm">Loading users...</div>
      ) : filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-zinc-200 p-12 text-center text-zinc-400 text-sm">No users found.</div>
      ) : (
        <div className="bg-white rounded-2xl border border-zinc-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-zinc-50 text-zinc-500 text-left">
                <tr>
                  <th className="px-6 py-3 font-medium">User</th>
                  <th className="px-6 py-3 font-medium">Email</th>
                  <th className="px-6 py-3 font-medium">Products</th>
                  <th className="px-6 py-3 font-medium">Trades</th>
                  <th className="px-6 py-3 font-medium">Last Activity</th>
                  <th className="px-6 py-3 font-medium">Joined</th>
                  <th className="px-6 py-3 font-medium">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {filtered.map((u) => (
                  <tr key={u._id} className="hover:bg-zinc-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-sm shrink-0">
                          {u.name?.[0]?.toUpperCase() || "U"}
                        </div>
                        <span className="font-semibold text-zinc-800">{u.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-zinc-500">{u.email}</td>
                    <td className="px-6 py-4">
                      <span className="bg-blue-50 text-blue-700 font-semibold px-2.5 py-1 rounded-full text-xs">{u.productCount}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="bg-purple-50 text-purple-700 font-semibold px-2.5 py-1 rounded-full text-xs">{u.tradeCount}</span>
                    </td>
                    <td className="px-6 py-4 text-zinc-400 text-xs">{new Date(u.lastActivity).toLocaleString()}</td>
                    <td className="px-6 py-4 text-zinc-400 text-xs">{new Date(u.createdAt).toLocaleDateString()}</td>
                    <td className="px-6 py-4">
                      <Link href={`/dashboard/users/${u._id}`}
                        className="bg-blue-700 text-white text-xs px-4 py-2 rounded-full hover:bg-blue-800 transition-colors">
                        View Details
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
