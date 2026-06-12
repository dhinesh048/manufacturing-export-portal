import Link from "next/link";

const posts = [
  { slug: "global-trade-trends-2024", title: "Global Trade Trends in 2024", excerpt: "Explore the biggest shifts in international trade this year, from supply chain resilience to green logistics.", category: "Trends", author: "James Carter", date: "2024-06-01" },
  { slug: "customs-clearance-guide", title: "A Complete Guide to Customs Clearance", excerpt: "Everything you need to know about navigating customs regulations for smooth cross-border shipments.", category: "Guide", author: "Sarah Lin", date: "2024-05-20" },
  { slug: "warehouse-management-tips", title: "Top 5 Warehouse Management Tips", excerpt: "Improve your warehouse efficiency with these proven strategies used by global logistics leaders.", category: "Operations", author: "Mike Patel", date: "2024-05-10" },
  { slug: "shipping-by-air-vs-sea", title: "Air vs Sea Freight: Which is Right for You?", excerpt: "A detailed comparison of air and sea freight to help you choose the best option for your cargo.", category: "Logistics", author: "Emma Torres", date: "2024-04-28" },
  { slug: "incoterms-explained", title: "Incoterms Explained for Beginners", excerpt: "Demystifying Incoterms — the international trade terms every importer and exporter should know.", category: "Guide", author: "James Carter", date: "2024-04-15" },
  { slug: "future-of-digital-freight", title: "The Future of Digital Freight Forwarding", excerpt: "How technology and AI are transforming the freight forwarding industry worldwide.", category: "Technology", author: "Sarah Lin", date: "2024-04-01" },
];

const categoryColors: Record<string, string> = {
  Trends: "bg-blue-100 text-blue-700",
  Guide: "bg-green-100 text-green-700",
  Operations: "bg-yellow-100 text-yellow-700",
  Logistics: "bg-purple-100 text-purple-700",
  Technology: "bg-pink-100 text-pink-700",
};

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-white font-sans">
      <nav className="flex justify-between items-center px-10 py-5 border-b border-zinc-200">
        <Link href="/" className="font-bold text-xl text-blue-700">TradeGlobal</Link>
        <div className="flex gap-6 text-sm text-zinc-500">
          <Link href="/services" className="hover:text-zinc-900">Services</Link>
          <Link href="/quote" className="hover:text-zinc-900">Quote</Link>
          <Link href="/tracking" className="hover:text-zinc-900">Track Shipment</Link>
          <Link href="/blog" className="text-blue-700 font-medium">Blog</Link>
          <Link href="/contact" className="hover:text-zinc-900">Contact</Link>
          <Link href="/login" className="text-blue-700 font-medium">Login</Link>
        </div>
      </nav>

      <section className="bg-blue-50 py-16 px-6 text-center">
        <h1 className="text-4xl font-bold text-blue-900 mb-3">News & Insights</h1>
        <p className="text-zinc-500 max-w-xl mx-auto">Stay updated with the latest trends, guides, and news in global trade.</p>
      </section>

      <section className="max-w-5xl mx-auto px-6 py-16">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <Link href={`/blog/${p.slug}`} key={p.slug}
              className="border border-zinc-200 rounded-2xl p-6 hover:shadow-md transition-shadow flex flex-col gap-3 group">
              <span className={`text-xs font-medium px-2 py-1 rounded-full w-fit ${categoryColors[p.category] || "bg-zinc-100 text-zinc-600"}`}>
                {p.category}
              </span>
              <h3 className="font-semibold text-zinc-800 group-hover:text-blue-700 transition-colors leading-6">{p.title}</h3>
              <p className="text-sm text-zinc-500 leading-6 flex-1">{p.excerpt}</p>
              <div className="flex justify-between text-xs text-zinc-400 mt-2">
                <span>{p.author}</span>
                <span>{p.date}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <footer className="text-center text-sm text-zinc-400 py-8 border-t border-zinc-200">
        © {new Date().getFullYear()} TradeGlobal. All rights reserved.
      </footer>
    </main>
  );
}
