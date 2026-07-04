import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import AboutTeaser from "@/components/AboutTeaser";

export const metadata: Metadata = {
  title: "About",
  description: "The story and workshop behind MOROW.",
};

const STEPS = [
  { title: "Design", desc: "Every cabinet starts as a full-scale drawing, reviewed against the last five prototypes we rejected." },
  { title: "Prototype", desc: "A working unit is built by hand and measured in our anechoic chamber before any tooling is cut." },
  { title: "Build", desc: "Small batches, built by the same two cabinetmakers from first cut to final varnish." },
  { title: "Test", desc: "Every finished pair is listened to, by ear, before it ships. Measurements confirm what we already heard." },
];

export default function AboutPage() {
  return (
    <main>
      <PageHeader
        eyebrow="About"
        title="We build speakers the slow way."
        description="MOROW was started by engineers who thought the industry had gotten faster and quieter at the same time — and not for the better."
      />
      <AboutTeaser />
      <section className="section-pad pb-32">
        <div className="mx-auto max-w-content grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STEPS.map((s, i) => (
            <div key={s.title} className="rounded-2xl bg-card border border-white/5 p-8">
              <span className="font-utility text-xs text-bronze">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="font-display text-lg text-warm-white mt-4 mb-3">{s.title}</h3>
              <p className="text-sm text-text-gray leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
