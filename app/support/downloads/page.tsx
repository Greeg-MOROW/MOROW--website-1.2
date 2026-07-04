import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = { title: "Downloads" };

const FILES = [
  { name: "Morow One — User Manual", type: "PDF" },
  { name: "Morow Studio — User Manual", type: "PDF" },
  { name: "Morow Reference — User Manual", type: "PDF" },
  { name: "Morow Air — Firmware v2.3", type: "ZIP" },
  { name: "Full Product Catalog", type: "PDF" },
];

export default function DownloadsPage() {
  return (
    <main>
      <PageHeader eyebrow="Support" title="Downloads" description="Manuals, firmware, and reference documents for every Morow product." />
      <div className="section-pad pb-32">
        <div className="mx-auto max-w-content divide-y divide-white/5 border-t border-b border-white/5">
          {FILES.map((f) => (
            <a key={f.name} href="#" className="flex items-center justify-between py-6 group">
              <span className="text-warm-white group-hover:text-bronze transition-colors">{f.name}</span>
              <span className="font-utility text-xs uppercase tracking-[0.2em] text-text-gray">{f.type} ↓</span>
            </a>
          ))}
        </div>
      </div>
    </main>
  );
}
