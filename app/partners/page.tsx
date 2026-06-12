import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const partners = [
  { name: "DHL", region: "Global", type: "Courier & Freight", desc: "World's leading logistics company operating in 220+ countries with 600,000+ employees." },
  { name: "Maersk", region: "Europe", type: "Ocean Freight", desc: "Largest container shipping company with 700+ vessels and routes to every major port." },
  { name: "FedEx", region: "North America", type: "Express Delivery", desc: "Trusted express delivery and freight solutions with a fleet of 680+ aircraft worldwide." },
  { name: "UPS", region: "North America", type: "Supply Chain", desc: "Integrated supply chain solutions with advanced tracking and 500,000+ daily deliveries." },
  { name: "MSC", region: "Global", type: "Ocean Freight", desc: "Second largest container line with routes across all continents and 650+ vessels." },
  { name: "Kuehne+Nagel", region: "Europe", type: "Freight Forwarding", desc: "Leading freight forwarder with expertise in air, sea, and road logistics in 100+ countries." },
  { name: "DB Schenker", region: "Europe", type: "Land Transport", desc: "Comprehensive land, air, and ocean transport services with 76,000 employees globally." },
  { name: "Flexport", region: "Asia", type: "Digital Freight", desc: "Modern digital freight forwarder powered by data, AI, and real-time supply chain visibility." },
];

const benefits = [
  { icon: "🌐", title: "Global Reach", desc: "Access to our network of 150+ countries and thousands of shipping routes." },
  { icon: "💼", title: "Dedicated Account Manager", desc: "A dedicated point of contact for seamless collaboration and support." },
  { icon: "📊", title: "Joint Marketing", desc: "Co-branded materials, lead sharing, and joint industry event participation." },
  { icon: "🔗", title: "API Integration", desc: "Seamless integration with our platform for real-time data exchange." },
];

export default function PartnersPage() {
  return (
    <div className="font-sans bg-white text-zinc-800">
      <Navbar />

      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-900 to-blue-700 text-white py-20 px-6 text-center">
        <span className="inline-block bg-blue-600 text-xs font-semibold px-3 py-1 rounded-full mb-4 uppercase tracking-wide">Global Network</span>
        <h1 className="text-4xl font-bold mb-4">Our Trusted Partners</h1>
        <p className="text-blue-100 max-w-2xl mx-auto leading-8">We collaborate with the world's most reputable logistics, freight, and supply chain companies to deliver unmatched global trade solutions.</p>
      </section>

      {/* Partners Grid */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {partners.map((p) => (
            <div key={p.name} className="border border-zinc-200 rounded-2xl p-6 hover:shadow-lg transition-shadow flex flex-col gap-3">
              <div className="w-14 h-14 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xl">{p.name[0]}</div>
              <div>
                <h3 className="font-bold text-zinc-800">{p.name}</h3>
                <div className="flex gap-2 items-center mt-1">
                  <span className="text-xs text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full font-medium">{p.type}</span>
                  <span className="text-xs text-zinc-400">{p.region}</span>
                </div>
              </div>
              <p className="text-sm text-zinc-500 leading-6">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Become a Partner */}
      <section className="bg-zinc-50 py-20 px-6">
        <div className="max-w-6xl mx-auto grid gap-12 lg:grid-cols-2 items-center">
          <div>
            <span className="text-blue-600 text-sm font-semibold uppercase tracking-wide">Partnership Program</span>
            <h2 className="text-3xl font-bold text-zinc-900 mt-2 mb-4">Become a TradeGlobal Partner</h2>
            <p className="text-zinc-500 leading-8 mb-6">Join our growing network of global trade partners and unlock new business opportunities. We partner with freight forwarders, customs brokers, warehousing providers, and technology companies.</p>
            <div className="grid grid-cols-2 gap-4 mb-8">
              {benefits.map((b) => (
                <div key={b.title} className="flex gap-3">
                  <span className="text-2xl">{b.icon}</span>
                  <div>
                    <p className="font-semibold text-zinc-800 text-sm">{b.title}</p>
                    <p className="text-xs text-zinc-500 leading-5 mt-0.5">{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link href="/contact" className="bg-blue-700 text-white px-7 py-3.5 rounded-full font-semibold text-sm hover:bg-blue-800 transition-colors inline-block">
              Apply for Partnership
            </Link>
          </div>
          <div className="bg-white border border-zinc-200 rounded-3xl p-8 flex flex-col gap-4">
            <h3 className="font-bold text-zinc-800 text-lg">Partnership Inquiry</h3>
            <input type="text" placeholder="Company Name" className="border border-zinc-300 rounded-lg px-4 py-3 text-sm outline-none focus:border-blue-500" />
            <input type="email" placeholder="Business Email" className="border border-zinc-300 rounded-lg px-4 py-3 text-sm outline-none focus:border-blue-500" />
            <select className="border border-zinc-300 rounded-lg px-4 py-3 text-sm outline-none focus:border-blue-500 bg-white text-zinc-600">
              <option>Select Partnership Type</option>
              <option>Freight Forwarder</option>
              <option>Customs Broker</option>
              <option>Warehousing Provider</option>
              <option>Technology Partner</option>
            </select>
            <textarea placeholder="Tell us about your company" rows={3} className="border border-zinc-300 rounded-lg px-4 py-3 text-sm outline-none focus:border-blue-500 resize-none" />
            <button className="bg-blue-700 text-white rounded-full py-3 text-sm font-semibold hover:bg-blue-800 transition-colors">Submit Inquiry</button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
