"use client";

import { useState } from "react";

const mockShipments: Record<string, {
  id: string; origin: string; destination: string;
  status: string; eta: string; carrier: string;
  steps: { label: string; date: string; done: boolean }[];
}> = {
  "SHP-001": {
    id: "SHP-001", origin: "New York, USA", destination: "Berlin, Germany",
    status: "In Transit", eta: "2024-06-08", carrier: "DHL",
    steps: [
      { label: "Order Placed", date: "2024-06-01", done: true },
      { label: "Picked Up", date: "2024-06-02", done: true },
      { label: "Departed Origin", date: "2024-06-03", done: true },
      { label: "In Transit", date: "2024-06-05", done: true },
      { label: "Arrived Destination", date: "2024-06-07", done: false },
      { label: "Delivered", date: "2024-06-08", done: false },
    ],
  },
  "SHP-002": {
    id: "SHP-002", origin: "Shanghai, China", destination: "Mumbai, India",
    status: "Delivered", eta: "2024-05-30", carrier: "Maersk",
    steps: [
      { label: "Order Placed", date: "2024-05-20", done: true },
      { label: "Picked Up", date: "2024-05-21", done: true },
      { label: "Departed Origin", date: "2024-05-22", done: true },
      { label: "In Transit", date: "2024-05-25", done: true },
      { label: "Arrived Destination", date: "2024-05-29", done: true },
      { label: "Delivered", date: "2024-05-30", done: true },
    ],
  },
  "SHP-003": {
    id: "SHP-003", origin: "London, UK", destination: "São Paulo, Brazil",
    status: "Pending", eta: "2024-06-15", carrier: "FedEx",
    steps: [
      { label: "Order Placed", date: "2024-06-05", done: true },
      { label: "Picked Up", date: "", done: false },
      { label: "Departed Origin", date: "", done: false },
      { label: "In Transit", date: "", done: false },
      { label: "Arrived Destination", date: "", done: false },
      { label: "Delivered", date: "", done: false },
    ],
  },
};

const statusColor: Record<string, string> = {
  "In Transit": "bg-blue-100 text-blue-700",
  "Delivered": "bg-green-100 text-green-700",
  "Pending": "bg-yellow-100 text-yellow-700",
};

export default function TrackingPage() {
  const [query, setQuery] = useState("");
  const [shipment, setShipment] = useState<typeof mockShipments[string] | null>(null);
  const [error, setError] = useState("");

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    const result = mockShipments[query.toUpperCase()];
    if (result) {
      setShipment(result);
      setError("");
    } else {
      setShipment(null);
      setError("No shipment found with that ID. Try SHP-001, SHP-002, or SHP-003.");
    }
  };

  return (
    <main className="min-h-screen bg-blue-50 font-sans">

      {/* Nav */}
      <nav className="flex justify-between items-center px-10 py-5 bg-white border-b border-zinc-200">
        <a href="/" className="font-bold text-xl text-blue-700">TradeGlobal</a>
        <a href="/" className="text-sm text-zinc-500 hover:text-zinc-900">← Back to Home</a>
      </nav>

      {/* Hero */}
      <section className="text-center py-16 px-6">
        <h1 className="text-4xl font-bold text-blue-900 mb-3">Track Your Shipment</h1>
        <p className="text-zinc-500 mb-8">Enter your shipment ID to get real-time updates.</p>

        <form onSubmit={handleTrack} className="flex gap-3 max-w-lg mx-auto">
          <input
            type="text"
            placeholder="e.g. SHP-001"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 border border-zinc-300 rounded-full px-5 py-3 text-sm outline-none focus:border-blue-500 bg-white"
          />
          <button
            type="submit"
            className="bg-blue-700 text-white rounded-full px-6 py-3 text-sm hover:bg-blue-800 transition-colors"
          >
            Track
          </button>
        </form>

        {error && <p className="text-sm text-red-500 mt-4">{error}</p>}
      </section>

      {/* Result */}
      {shipment && (
        <section className="max-w-3xl mx-auto px-6 pb-20">

          {/* Info Card */}
          <div className="bg-white rounded-2xl border border-zinc-200 p-6 mb-6">
            <div className="flex justify-between items-start flex-wrap gap-4">
              <div>
                <p className="text-xs text-zinc-400 mb-1">Shipment ID</p>
                <p className="font-bold text-lg text-blue-700">{shipment.id}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColor[shipment.status]}`}>
                {shipment.status}
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 text-sm">
              <div>
                <p className="text-zinc-400 text-xs mb-1">Origin</p>
                <p className="font-medium text-zinc-700">{shipment.origin}</p>
              </div>
              <div>
                <p className="text-zinc-400 text-xs mb-1">Destination</p>
                <p className="font-medium text-zinc-700">{shipment.destination}</p>
              </div>
              <div>
                <p className="text-zinc-400 text-xs mb-1">Carrier</p>
                <p className="font-medium text-zinc-700">{shipment.carrier}</p>
              </div>
              <div>
                <p className="text-zinc-400 text-xs mb-1">ETA</p>
                <p className="font-medium text-zinc-700">{shipment.eta}</p>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="bg-white rounded-2xl border border-zinc-200 p-6">
            <h3 className="font-semibold text-zinc-800 mb-6">Tracking Timeline</h3>
            <div className="flex flex-col gap-0">
              {shipment.steps.map((step, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className={`w-4 h-4 rounded-full border-2 mt-0.5 ${step.done ? "bg-blue-600 border-blue-600" : "bg-white border-zinc-300"}`} />
                    {i < shipment.steps.length - 1 && (
                      <div className={`w-0.5 flex-1 my-1 ${step.done ? "bg-blue-300" : "bg-zinc-200"}`} />
                    )}
                  </div>
                  <div className="pb-6">
                    <p className={`text-sm font-medium ${step.done ? "text-zinc-800" : "text-zinc-400"}`}>{step.label}</p>
                    {step.date && <p className="text-xs text-zinc-400 mt-0.5">{step.date}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="text-center text-sm text-zinc-400 py-8 border-t border-zinc-200 bg-white">
        © {new Date().getFullYear()} TradeGlobal. All rights reserved.
      </footer>
    </main>
  );
}
