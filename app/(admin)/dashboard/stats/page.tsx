"use client";

import { useState } from "react";

const initial = [
  { id: 1, label: "Countries Served", value: "150+" },
  { id: 2, label: "Shipments Delivered", value: "20K+" },
  { id: 3, label: "Global Partners", value: "500+" },
  { id: 4, label: "Years of Experience", value: "15+" },
];

export default function StatsPage() {
  const [stats, setStats] = useState(initial);
  const [editing, setEditing] = useState<number | null>(null);
  const [editValue, setEditValue] = useState("");

  const startEdit = (id: number, value: string) => {
    setEditing(id);
    setEditValue(value);
  };

  const saveEdit = (id: number) => {
    setStats((prev) => prev.map((s) => s.id === id ? { ...s, value: editValue } : s));
    setEditing(null);
  };

  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-2xl font-semibold text-zinc-800">Stats</h2>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.id} className="bg-white rounded-xl border border-zinc-200 p-5 flex flex-col gap-3">
            <p className="text-sm text-zinc-500">{s.label}</p>
            {editing === s.id ? (
              <div className="flex gap-2">
                <input
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  className="border border-zinc-300 rounded-lg px-2 py-1 text-sm w-full outline-none focus:border-blue-500"
                />
                <button onClick={() => saveEdit(s.id)} className="text-xs text-blue-600 font-medium hover:underline">Save</button>
              </div>
            ) : (
              <div className="flex justify-between items-center">
                <p className="text-2xl font-bold text-zinc-800">{s.value}</p>
                <button onClick={() => startEdit(s.id, s.value)} className="text-xs text-zinc-400 hover:text-blue-600">✏️</button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
