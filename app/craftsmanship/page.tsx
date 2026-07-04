import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Materials from "@/components/Materials";
import Engineering from "@/components/Engineering";

export const metadata: Metadata = {
  title: "Craftsmanship",
  description: "How a MOROW loudspeaker is built, material by material.",
};

export default function CraftsmanshipPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Craftsmanship"
        title="Handmade, not hand-waved."
        description="From raw walnut to final listening test, every cabinet passes through the same small team. Nothing here is outsourced."
      />
      <Materials />
      <Engineering />
    </main>
  );
}
