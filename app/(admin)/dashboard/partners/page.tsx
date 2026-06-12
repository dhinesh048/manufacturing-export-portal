"use client";

import { useState } from "react";

const initial = [
  { id: 1, name: "DHL", region: "Global", status: "Active" },
  { id: 2, name: "Maersk", region: "Europe", status: "Active" },
  { id: 3, name: "FedEx", region: "North America", status: "Active" },
  { id: 4, name: "UPS", region: "North America", status: "Inactive" },
  { id: 5, name: "MSC", region: "Global", status: "Active" },
  { id: 6, name: "Kuehne+Nagel", region: "Europe", status: "Active" },
  { id: 7, name: "DB Schenker", region: "Europe", status: "Inactive" },
  { id: 8, name: "Flexport", region: "Asia", status: "Active" },
];

export default function PartnersPage() {
  const [partners, setPartners] = useState(initial);

  const remove = (id: number) => setPartners((prev) => prev.filter((p) => p.id !== id));

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-semibold text-zinc-800">Partners</h2>
        <button className="bg-blue-700 text-white text-sm px-4 py-2 rounded-full hover:bg-blue-800 transition-colors">
          + Add Partner
        </button>
      </div>

      <div className="bg-white rounded-xl border border-zinc-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-zinc-50 text-zinc-500 text-left">
            <tr>
              <th className="px-6 py-3 font-medium">Name</th>
              <th className="px-6 py-3 font-medium">Region</th>
              <th className="px-6 py-3 font-medium">Status</th>
              <th className="px-6 py-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100">
            {partners.map((p) => (
              <tr key={p.id} className="hover:bg-zinc-50 transition-colors">
                <td className="px-6 py-4 font-medium text-zinc-800">{p.name}</td>
                <td className="px-6 py-4 text-zinc-500">{p.region}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${p.status === "Active" ? "bg-green-100 text-green-700" : "bg-zinc-100 text-zinc-500"}`}>
                    {p.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <button onClick={() => remove(p.id)} className="text-xs text-red-500 hover:underline">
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
