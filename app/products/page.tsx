import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Products",
  description: "The complete MOROW loudspeaker range.",
};

const CATEGORIES = [
  { name: "Bookshelf", model: "Morow One", desc: "Compact, full-range, built for the desk or the stand." },
  { name: "Floorstanding", model: "Morow Studio", desc: "Three-way architecture tuned for a real listening room." },
  { name: "Reference", model: "Morow Reference", desc: "The flagship. No compromise, in either direction." },
  { name: "Center", model: "Morow Center", desc: "Matched voicing for dialogue-critical home cinema." },
  { name: "Subwoofer", model: "Morow Sub 12", desc: "Sealed aluminum enclosure, 500W Class-D amplification." },
  { name: "Architectural", model: "Morow In-Wall", desc: "Flush-mount drivers for rooms with nothing to spare." },
  { name: "Wireless", model: "Morow Air", desc: "The full Morow sound, without the cable run." },
];

export default function ProductsPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Products"
        title="Seven categories. One standard."
        description="Every Morow speaker is voiced by the same team, in the same room, against the same reference. Choose the format that fits your space — not the other way around."
      />
      <div className="section-pad pb-32">
        <div className="mx-auto max-w-content grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORIES.map((c) => (
            <div
              key={c.model}
              className="group rounded-2xl bg-card border border-white/5 p-8 hover:border-bronze/40 transition-colors"
            >
              <div className="h-40 mb-6 rounded-xl bg-gradient-to-br from-[#241511] to-[#0c0a09] flex items-center justify-center">
                <div className="h-16 w-16 rounded-full border border-bronze/40" />
              </div>
              <p className="font-utility text-[10px] uppercase tracking-[0.25em] text-bronze mb-2">
                {c.name}
              </p>
              <h2 className="font-display text-xl text-warm-white mb-3">{c.model}</h2>
              <p className="text-sm text-text-gray leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
