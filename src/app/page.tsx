import React from "react";
import { StorefrontExperience } from "@/components/StorefrontExperience";
import { PRODUCTS } from "@/data/kosaData";

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Store",
    name: "Kosa-Art",
    description:
      "Handcrafted organic cotton clothing brand woven by local West African artisans.",
    makesOffer: PRODUCTS.map((p) => ({
      "@type": "Offer",
      priceCurrency: "XOF",
      price: p.priceXOF,
      availability: "https://schema.org/InStock",
      itemOffered: {
        "@type": "Product",
        name: p.name.en,
        description: p.fabricNote.en,
        material: "100% Organic Cotton",
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <StorefrontExperience />
    </>
  );
}
