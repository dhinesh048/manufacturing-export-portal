import Link from "next/link";
import { notFound } from "next/navigation";

const posts: Record<string, { title: string; category: string; author: string; date: string; content: string }> = {
  "global-trade-trends-2024": {
    title: "Global Trade Trends in 2024", category: "Trends", author: "James Carter", date: "2024-06-01",
    content: `The global trade landscape in 2024 is shaped by several key forces. Supply chain resilience has become a top priority for businesses worldwide after the disruptions of recent years.\n\nGreen logistics is gaining momentum as companies commit to reducing their carbon footprint. Electric freight vehicles, sustainable packaging, and carbon offset programs are becoming standard practice.\n\nDigital transformation continues to accelerate, with AI-powered route optimization, real-time tracking, and automated customs processing becoming the norm rather than the exception.\n\nEmerging markets in Southeast Asia and Africa are opening new trade corridors, offering exciting opportunities for forward-thinking businesses.\n\nFinally, geopolitical shifts are reshaping trade routes and partnerships, making it more important than ever to have a flexible and responsive logistics strategy.`,
  },
  "customs-clearance-guide": {
    title: "A Complete Guide to Customs Clearance", category: "Guide", author: "Sarah Lin", date: "2024-05-20",
    content: `Customs clearance is the process of getting permission from a country's customs authority to import or export goods. Understanding this process is essential for smooth international trade.\n\nKey documents required include the commercial invoice, packing list, bill of lading or airway bill, and certificate of origin. Depending on the goods and destination, you may also need licenses or permits.\n\nTariff classification is critical. Every product has an HS (Harmonized System) code that determines the applicable duties and taxes. Getting this wrong can lead to delays and penalties.\n\nWorking with a licensed customs broker can save significant time and reduce the risk of compliance issues. They stay up to date with ever-changing regulations and have established relationships with customs authorities.\n\nAlways declare the true value of your goods. Under-declaring to reduce duties is illegal and can result in seizure of goods and heavy fines.`,
  },
  "warehouse-management-tips": {
    title: "Top 5 Warehouse Management Tips", category: "Operations", author: "Mike Patel", date: "2024-05-10",
    content: `Efficient warehouse management is the backbone of a successful supply chain. Here are five proven strategies to optimize your operations.\n\n1. Implement a Warehouse Management System (WMS). A good WMS gives you real-time visibility into inventory levels, locations, and movements, reducing errors and improving efficiency.\n\n2. Optimize your layout. Place fast-moving items close to shipping areas to reduce picking time. Use vertical space effectively with appropriate racking systems.\n\n3. Adopt lean principles. Eliminate waste in all forms — excess inventory, unnecessary movement, waiting time, and overprocessing.\n\n4. Train your staff regularly. Well-trained employees make fewer mistakes and work more efficiently. Invest in ongoing training and clear standard operating procedures.\n\n5. Use data to drive decisions. Track key metrics like order accuracy, pick rates, and inventory turnover. Use this data to identify bottlenecks and continuously improve.`,
  },
  "shipping-by-air-vs-sea": {
    title: "Air vs Sea Freight: Which is Right for You?", category: "Logistics", author: "Emma Torres", date: "2024-04-28",
    content: `Choosing between air and sea freight is one of the most important decisions in international logistics. Each has distinct advantages and trade-offs.\n\nAir freight is fast — typically 1-5 days for international shipments. It's ideal for high-value, time-sensitive, or perishable goods. However, it's significantly more expensive than sea freight and has strict weight and size limitations.\n\nSea freight is the backbone of global trade, carrying about 90% of the world's goods. It's cost-effective for large volumes and suitable for most types of cargo. The main drawback is transit time, which can range from days to weeks depending on the route.\n\nConsider air freight if: your goods are time-sensitive, high-value, or lightweight. Consider sea freight if: you're shipping large volumes, heavy or bulky cargo, or non-urgent goods.\n\nMany businesses use a combination of both, using air for urgent orders and sea for regular replenishment stock.`,
  },
  "incoterms-explained": {
    title: "Incoterms Explained for Beginners", category: "Guide", author: "James Carter", date: "2024-04-15",
    content: `Incoterms (International Commercial Terms) are a set of 11 internationally recognized rules that define the responsibilities of buyers and sellers in international trade transactions.\n\nThey specify who is responsible for shipping costs, insurance, and risk at each stage of the journey. Using the correct Incoterm in your contracts is essential for avoiding disputes.\n\nThe most commonly used Incoterms include:\n\nEXW (Ex Works): The seller makes the goods available at their premises. The buyer bears all costs and risks from that point.\n\nFOB (Free on Board): The seller delivers goods on board the vessel. Risk transfers to the buyer once goods are on the ship.\n\nCIF (Cost, Insurance, Freight): The seller pays for cost, insurance, and freight to the destination port. Risk transfers when goods are on board.\n\nDDP (Delivered Duty Paid): The seller bears all costs including duties and taxes until the goods are delivered to the buyer's premises.`,
  },
  "future-of-digital-freight": {
    title: "The Future of Digital Freight Forwarding", category: "Technology", author: "Sarah Lin", date: "2024-04-01",
    content: `Digital freight forwarding is transforming the logistics industry, making it faster, more transparent, and more efficient than ever before.\n\nAI and machine learning are being used to optimize routes, predict delays, and automate document processing. What once took days of manual work can now be done in minutes.\n\nBlockchain technology is improving supply chain transparency, allowing all parties to track goods in real time and verify the authenticity of documents.\n\nDigital platforms are enabling instant quotes, online booking, and real-time tracking, giving shippers unprecedented visibility and control over their supply chains.\n\nThe rise of digital freight forwarders like Flexport has forced traditional players to accelerate their digital transformation or risk being left behind.\n\nLooking ahead, we can expect increased automation, greater use of IoT sensors for cargo monitoring, and more integrated platforms that connect all stakeholders in the supply chain.`,
  },
};

export function generateStaticParams() {
  return Object.keys(posts).map((slug) => ({ slug }));
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = posts[slug];
  if (!post) notFound();

  return (
    <main className="min-h-screen bg-white font-sans">
      <nav className="flex justify-between items-center px-10 py-5 border-b border-zinc-200">
        <Link href="/" className="font-bold text-xl text-blue-700">TradeGlobal</Link>
        <Link href="/blog" className="text-sm text-zinc-500 hover:text-zinc-900">← Back to Blog</Link>
      </nav>

      <article className="max-w-3xl mx-auto px-6 py-16">
        <span className="text-xs font-medium px-2 py-1 rounded-full bg-blue-100 text-blue-700">{post.category}</span>
        <h1 className="text-4xl font-bold text-zinc-900 mt-4 mb-3 leading-tight">{post.title}</h1>
        <div className="flex gap-4 text-sm text-zinc-400 mb-10">
          <span>{post.author}</span>
          <span>·</span>
          <span>{post.date}</span>
        </div>
        <div className="prose prose-zinc max-w-none">
          {post.content.split("\n\n").map((para, i) => (
            <p key={i} className="text-zinc-600 leading-8 mb-5">{para}</p>
          ))}
        </div>
        <div className="mt-12 pt-8 border-t border-zinc-200">
          <Link href="/blog" className="text-sm text-blue-600 hover:underline">← Back to all posts</Link>
        </div>
      </article>

      <footer className="text-center text-sm text-zinc-400 py-8 border-t border-zinc-200">
        © {new Date().getFullYear()} TradeGlobal. All rights reserved.
      </footer>
    </main>
  );
}
