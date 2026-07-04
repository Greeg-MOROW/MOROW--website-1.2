import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Journal",
  description: "Notes on sound, materials, and process from MOROW.",
};

const ARTICLES = [
  { title: "Why we still hand-sand every cabinet", tag: "Craft", read: "6 min" },
  { title: "Inside the anechoic chamber", tag: "Engineering", read: "9 min" },
  { title: "Choosing walnut over veneer", tag: "Materials", read: "4 min" },
  { title: "What phase coherence actually sounds like", tag: "Technology", read: "7 min" },
];

export default function JournalPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Journal"
        title="Notes from the workshop."
        description="Long-form writing on sound, materials, and the decisions behind each product."
      />
      <div className="section-pad pb-32">
        <div className="mx-auto max-w-content grid grid-cols-1 md:grid-cols-2 gap-6">
          {ARTICLES.map((a) => (
            <a
              key={a.title}
              href="#"
              className="group block rounded-2xl overflow-hidden bg-card border border-white/5 hover:border-bronze/40 transition-colors"
            >
              <div className="h-64 bg-gradient-to-br from-[#241511] to-[#0c0a09]" />
              <div className="p-8">
                <p className="font-utility text-[10px] uppercase tracking-[0.25em] text-bronze mb-3">
                  {a.tag} · {a.read}
                </p>
                <h2 className="font-display text-2xl text-warm-white leading-snug group-hover:text-hover-bronze transition-colors">
                  {a.title}
                </h2>
              </div>
            </a>
          ))}
        </div>
      </div>
    </main>
  );
}
