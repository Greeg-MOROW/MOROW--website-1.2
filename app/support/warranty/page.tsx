import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = { title: "Warranty" };

const TERMS = [
  { title: "Coverage", desc: "Every Morow loudspeaker carries a 10-year warranty on cabinet and drivers from date of purchase." },
  { title: "Electronics", desc: "Amplification and wireless modules (Morow Air) carry a 3-year warranty." },
  { title: "What's covered", desc: "Manufacturing defects, driver failure, and finish issues under normal use." },
  { title: "What's not", desc: "Damage from misuse, unauthorized modification, or use outside rated power handling." },
];

export default function WarrantyPage() {
  return (
    <main>
      <PageHeader eyebrow="Support" title="Warranty" description="Straightforward coverage, honored by the people who built your speakers." />
      <div className="section-pad pb-32">
        <div className="mx-auto max-w-content grid grid-cols-1 md:grid-cols-2 gap-6">
          {TERMS.map((t) => (
            <div key={t.title} className="rounded-2xl bg-card border border-white/5 p-8">
              <h3 className="font-display text-lg text-warm-white mb-3">{t.title}</h3>
              <p className="text-sm text-text-gray leading-relaxed">{t.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
