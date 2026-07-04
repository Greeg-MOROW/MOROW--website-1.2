import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Technology from "@/components/Technology";

export const metadata: Metadata = {
  title: "Technology",
  description: "The proprietary systems inside every MOROW loudspeaker.",
};

export default function TechnologyPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Technology"
        title="Six systems. Zero shortcuts."
        description="Every technology below was developed in-house because the part we needed didn't exist off the shelf."
      />
      <Technology />
    </main>
  );
}
