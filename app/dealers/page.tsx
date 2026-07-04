import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = { title: "Dealers" };

const DEALERS = [
  { city: "New York, USA", name: "Soundstage Audio" },
  { city: "London, UK", name: "The Listening Room" },
  { city: "Tokyo, Japan", name: "Onkyo House" },
  { city: "Berlin, Germany", name: "Klangwerk" },
  { city: "Sydney, Australia", name: "Hi-Fi Collective" },
];

export default function DealersPage() {
  return (
    <main>
      <PageHeader eyebrow="Dealers" title="Hear Morow in person." description="Find an authorized dealer near you." />
      <div className="section-pad pb-32">
        <div className="mx-auto max-w-content divide-y divide-white/5 border-t border-b border-white/5">
          {DEALERS.map((d) => (
            <div key={d.name} className="flex items-center justify-between py-6">
              <span className="text-warm-white">{d.name}</span>
              <span className="font-utility text-xs uppercase tracking-[0.2em] text-text-gray">{d.city}</span>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
