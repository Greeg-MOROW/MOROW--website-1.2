import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with MOROW.",
};

export default function ContactPage() {
  return (
    <main>
      <PageHeader eyebrow="Contact" title="Talk to us." />
      <div className="section-pad pb-32">
        <div className="mx-auto max-w-content max-w-xl">
          <form className="space-y-6">
            <div>
              <label className="block font-utility text-xs uppercase tracking-[0.2em] text-text-gray mb-3">
                Name
              </label>
              <input
                type="text"
                className="w-full bg-card border border-white/10 rounded-lg px-5 py-4 text-warm-white focus:outline-none focus:border-bronze"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="block font-utility text-xs uppercase tracking-[0.2em] text-text-gray mb-3">
                Email
              </label>
              <input
                type="email"
                className="w-full bg-card border border-white/10 rounded-lg px-5 py-4 text-warm-white focus:outline-none focus:border-bronze"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="block font-utility text-xs uppercase tracking-[0.2em] text-text-gray mb-3">
                Message
              </label>
              <textarea
                rows={5}
                className="w-full bg-card border border-white/10 rounded-lg px-5 py-4 text-warm-white focus:outline-none focus:border-bronze"
                placeholder="How can we help?"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-3 rounded-full border border-white/15 px-8 py-4 font-utility text-xs uppercase tracking-[0.25em] text-warm-white hover:border-bronze hover:bg-bronze/10 transition-all"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
