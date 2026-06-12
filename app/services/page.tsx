import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const services = [
  { icon: "🚢", title: "Import & Export", slug: "import-export", desc: "Seamless cross-border movement of goods with full documentation, compliance, and trade finance support.", features: ["HS Code Classification", "Trade Documentation", "Letter of Credit", "Incoterms Advisory"] },
  { icon: "🚛", title: "Freight & Logistics", slug: "logistics", desc: "End-to-end multimodal freight management — air, sea, road and rail — tailored to your cargo needs.", features: ["Air Freight", "Ocean Freight", "Road Transport", "Rail Cargo"] },
  { icon: "📋", title: "Customs Clearance", slug: "customs-clearance", desc: "Expert handling of customs regulations, duty optimization, and compliance at all major global ports.", features: ["Import Licensing", "Duty Drawback", "Tariff Classification", "Compliance Audits"] },
  { icon: "📦", title: "Warehousing & Storage", slug: "warehousing", desc: "Secure, climate-controlled storage and inventory management at strategic global hub locations.", features: ["Bonded Warehousing", "Inventory Management", "Pick & Pack", "Cold Storage"] },
  { icon: "🛡️", title: "Cargo Insurance", slug: "import-export", desc: "Comprehensive cargo insurance solutions protecting your goods from origin to destination worldwide.", features: ["All-Risk Coverage", "Marine Insurance", "Claims Support", "Risk Assessment"] },
  { icon: "📊", title: "Trade Consultancy", slug: "import-export", desc: "Strategic trade advisory services to help businesses navigate international markets and regulations.", features: ["Market Entry", "Regulatory Advice", "Supply Chain Audit", "Cost Optimization"] },
];

const process = [
  { step: "01", title: "Submit Requirements", desc: "Share your cargo details, origin, destination, and timeline with our team." },
  { step: "02", title: "Receive Custom Plan", desc: "We design the optimal trade solution with pricing and documentation checklist." },
  { step: "03", title: "We Execute", desc: "Our experts handle all logistics, customs, and compliance on your behalf." },
  { step: "04", title: "Delivery & Report", desc: "Goods delivered on time with full shipment report and documentation." },
];

export default function ServicesPage() {
  return (
    <div className="font-sans bg-white text-zinc-800">
      <Navbar />

      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-900 to-blue-700 text-white py-20 px-6 text-center">
        <span className="inline-block bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full mb-4 uppercase tracking-wide">Our Services</span>
        <h1 className="text-4xl font-bold mb-4">Complete Global Trade Solutions</h1>
        <p className="text-blue-100 max-w-2xl mx-auto leading-8">From freight forwarding to customs compliance, we provide everything your business needs to trade internationally with confidence.</p>
      </section>

      {/* Services Grid */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <Link href={`/services/${s.slug}`} key={s.title}
              className="border border-zinc-200 rounded-2xl p-7 hover:shadow-xl hover:border-blue-200 transition-all group flex flex-col">
              <div className="text-4xl mb-4">{s.icon}</div>
              <h3 className="text-lg font-bold text-zinc-800 mb-2 group-hover:text-blue-700 transition-colors">{s.title}</h3>
              <p className="text-sm text-zinc-500 leading-6 mb-5 flex-1">{s.desc}</p>
              <ul className="flex flex-col gap-1.5">
                {s.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-xs text-zinc-600">
                    <span className="text-blue-600 font-bold">✓</span> {f}
                  </li>
                ))}
              </ul>
              <span className="mt-5 text-sm text-blue-600 font-semibold group-hover:underline">Learn more →</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="bg-zinc-50 py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-blue-600 text-sm font-semibold uppercase tracking-wide">Our Process</span>
            <h2 className="text-3xl font-bold text-zinc-900 mt-2">How We Work</h2>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((p) => (
              <div key={p.step} className="text-center">
                <div className="w-12 h-12 rounded-full bg-blue-700 text-white font-bold flex items-center justify-center mx-auto mb-4">{p.step}</div>
                <h3 className="font-semibold text-zinc-800 mb-2">{p.title}</h3>
                <p className="text-sm text-zinc-500 leading-6">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl font-bold text-zinc-900 mb-4">Need a Custom Trade Solution?</h2>
        <p className="text-zinc-500 mb-8 leading-7">Our trade specialists are ready to build a solution tailored to your specific cargo, route, and compliance requirements.</p>
        <div className="flex justify-center gap-4 flex-wrap">
          <Link href="/quote" className="bg-blue-700 text-white px-8 py-3.5 rounded-full font-semibold text-sm hover:bg-blue-800 transition-colors">Get a Free Quote</Link>
          <Link href="/contact" className="border border-zinc-300 text-zinc-700 px-8 py-3.5 rounded-full font-semibold text-sm hover:bg-zinc-50 transition-colors">Contact an Expert</Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
