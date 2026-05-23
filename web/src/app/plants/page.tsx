import type { Metadata } from "next";
import PlantChecker from "@/components/PlantChecker";
import { PLANTS } from "@/lib/plants";

export const metadata: Metadata = {
  title: "Cat-Safe Plants & Toxins — what's poisonous to cats?",
  description:
    "Quickly check whether common houseplants, flowers, herbs, essential oils and household items are safe, risky, or toxic for cats — lilies, sago palm, tea-tree oil, pothos, and more.",
};

const TOXIC_HIGHLIGHTS = ["Lily (true Lilium)", "Sago palm", "Oleander", "Tea-tree oil"] as const;

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: TOXIC_HIGHLIGHTS.map((name) => {
    const plant = PLANTS.find((p) => p.name === name);
    if (!plant) return null;
    return {
      "@type": "Question",
      name: `Is ${plant.name.toLowerCase()} toxic to cats?`,
      acceptedAnswer: {
        "@type": "Answer",
        text: `${plant.note} (${plant.safety})`,
      },
    };
  }).filter((x): x is NonNullable<typeof x> => Boolean(x)),
};

export default function PlantsPage() {
  return (
    <section>
      <h1 className="text-2xl font-bold mb-1">Cat-Safe Plants & Toxins 🌿</h1>
      <p className="opacity-60 mb-6 text-sm">
        Search a plant, flower, herb, essential oil or household item — see if
        it&rsquo;s safe to have around a cat, worth caution, or seriously toxic.
      </p>

      <PlantChecker />

      <p className="text-xs opacity-50 mt-6">
        True lilies (Lilium and Hemerocallis spp.) are the single biggest plant
        risk to cats — even pollen on the fur, licked off during grooming, can
        cause acute kidney failure. If you suspect any exposure, call your vet
        immediately.
      </p>

      <script type="application/ld+json" suppressHydrationWarning>
        {JSON.stringify(faqLd).replace(/</g, "\\u003c")}
      </script>
    </section>
  );
}
