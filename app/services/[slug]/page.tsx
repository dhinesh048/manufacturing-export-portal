import { notFound } from "next/navigation";
import { services } from "./data";

export function generateStaticParams() {
  return Object.keys(services).map((slug) => ({ slug }));
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services[slug];

  if (!service) notFound();

  return (
    <main className="min-h-screen bg-white text-zinc-800 font-sans">

      {/* Nav */}
      <nav className="flex justify-between items-center px-10 py-5 border-b border-zinc-200">
        <a href="/" className="font-bold text-xl text-blue-700">TradeGlobal</a>
        <a href="/#services" className="text-sm text-zinc-500 hover:text-zinc-900">← Back to Services</a>
      </nav>

      {/* Hero */}
      <section className="bg-blue-50 py-20 px-6 text-center">
        <div className="text-6xl mb-4">{service.icon}</div>
        <h1 className="text-4xl font-bold text-blue-900 mb-3">{service.title}</h1>
        <p className="text-zinc-500 max-w-xl mx-auto text-lg">{service.desc}</p>
      </section>

      {/* Details */}
      <section className="max-w-3xl mx-auto px-6 py-20">
        <h2 className="text-2xl font-semibold mb-6">What We Offer</h2>
        <ul className="flex flex-col gap-4">
          {service.details.map((item) => (
            <li key={item} className="flex items-start gap-3 border border-zinc-200 rounded-xl px-5 py-4 text-sm text-zinc-600">
              <span className="text-blue-600 font-bold mt-0.5">✓</span>
              {item}
            </li>
          ))}
        </ul>
      </section>

      {/* CTA */}
      <section className="bg-blue-700 text-white text-center py-16 px-6">
        <h2 className="text-2xl font-semibold mb-3">Interested in {service.title}?</h2>
        <p className="text-blue-200 mb-6 text-sm">Get in touch with our experts today.</p>
        <a
          href="/#contact"
          className="px-6 py-3 rounded-full bg-white text-blue-700 text-sm font-medium hover:bg-blue-50 transition-colors"
        >
          Contact Us
        </a>
      </section>

      {/* Footer */}
      <footer className="text-center text-sm text-zinc-400 py-8 border-t border-zinc-200">
        © {new Date().getFullYear()} TradeGlobal. All rights reserved.
      </footer>

    </main>
  );
}
