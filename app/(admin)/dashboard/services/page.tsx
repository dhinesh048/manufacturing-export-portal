"use client";

import { useState } from "react";

const initial = [
  { id: 1, title: "Import & Export", icon: "🚢", status: "Active" },
  { id: 2, title: "Logistics", icon: "🚛", status: "Active" },
  { id: 3, title: "Customs Clearance", icon: "📋", status: "Active" },
  { id: 4, title: "Warehousing", icon: "📦", status: "Inactive" },
];

export default function ServicesPage() {
  const [services, setServices] = useState(initial);

  const toggleStatus = (id: number) => {
    setServices((prev) =>
      prev.map((s) => s.id === id ? { ...s, status: s.status === "Active" ? "Inactive" : "Active" } : s)
    );
  };

  const remove = (id: number) => setServices((prev) => prev.filter((s) => s.id !== id));

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-semibold text-zinc-800">Services</h2>
        <button className="bg-blue-700 text-white text-sm px-4 py-2 rounded-full hover:bg-blue-800 transition-colors">
          + Add Service
        </button>
      </div>

      <div className="bg-white rounded-xl border border-zinc-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-zinc-50 text-zinc-500 text-left">
            <tr>
              <th className="px-6 py-3 font-medium">Icon</th>
              <th className="px-6 py-3 font-medium">Title</th>
              <th className="px-6 py-3 font-medium">Status</th>
              <th className="px-6 py-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100">
            {services.map((s) => (
              <tr key={s.id} className="hover:bg-zinc-50 transition-colors">
                <td className="px-6 py-4 text-2xl">{s.icon}</td>
                <td className="px-6 py-4 font-medium text-zinc-800">{s.title}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${s.status === "Active" ? "bg-green-100 text-green-700" : "bg-zinc-100 text-zinc-500"}`}>
                    {s.status}
                  </span>
                </td>
                <td className="px-6 py-4 flex gap-3">
                  <button onClick={() => toggleStatus(s.id)} className="text-xs text-blue-600 hover:underline">
                    Toggle
                  </button>
                  <button onClick={() => remove(s.id)} className="text-xs text-red-500 hover:underline">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
