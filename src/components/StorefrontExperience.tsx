"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Copy,
  Mail,
  MessageCircle,
  ShieldCheck,
  Clock,
  Zap,
} from "lucide-react";
import {
  BRAND_COLORS,
  MAPIRO_EMAILS,
  PRODUCTS,
  Product,
  TEXTILE_GALLERY,
  WORKSHOP_DOCUMENTARY,
  formatMoney,
  t,
} from "@/data/kosaData";
import { CURRENCY_ORDER, useLocale } from "@/context/LocaleContext";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { KosaLogo } from "./KosaLogo";
import { WovenBorder } from "./WovenBorder";
import { BagItem, ExpressCheckoutDrawer } from "./ExpressCheckoutDrawer";
import { WhatsAppConciergeModal } from "./WhatsAppConciergeModal";

export function StorefrontExperience() {
  const { lang, currency, setCurrency } = useLocale();
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({
    "kosa-01": "M",
    "kosa-02": "M",
    "kosa-03": "L",
    "kosa-04": "S",
    "kosa-05": "M",
    "kosa-06": "L",
  });
  const [bag, setBag] = useState<BagItem[]>([
    { product: PRODUCTS[0], size: "M", quantity: 1 },
  ]);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [isConciergeOpen, setIsConciergeOpen] = useState(false);
  const [discountUnlocked, setDiscountUnlocked] = useState(false);
  const [leadEmail, setLeadEmail] = useState("");
  const [showMapiroPreview, setShowMapiroPreview] = useState(false);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const filteredProducts =
    activeCategory === "All"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  const totalBagCount = bag.reduce((sum, i) => sum + i.quantity, 0);

  const handleQuickBuy = (product: Product) => {
    const chosenSize = selectedSizes[product.id] || product.sizes[0];
    setBag((prev) => {
      const existing = prev.find(
        (i) => i.product.id === product.id && i.size === chosenSize
      );
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id && i.size === chosenSize
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [...prev, { product, size: chosenSize, quantity: 1 }];
    });
    setIsBagOpen(true);
  };

  const handleRemoveBagItem = (productId: string, size: string) => {
    setBag((prev) =>
      prev.filter((i) => !(i.product.id === productId && i.size === size))
    );
  };

  const handleLeadMagnetSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadEmail.trim()) return;
    setDiscountUnlocked(true);
    setShowMapiroPreview(true);
  };

  const handleCopyHex = (hex: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(hex);
    }
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1600);
  };

  const categoryLabels: Record<string, { en: string; fr: string }> = {
    All: { en: "All Pieces (6)", fr: "Toutes les Pièces (6)" },
    Dresses: { en: "Dresses", fr: "Robes" },
    Sets: { en: "Tailored Sets", fr: "Ensembles" },
    Tunics: { en: "Tunics", fr: "Tuniques" },
  };

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader
        bagCount={totalBagCount}
        onOpenBag={() => setIsBagOpen(true)}
        onOpenConcierge={() => setIsConciergeOpen(true)}
      />

      <main className="flex-1">
        {/* HERO COVER — Architectural Editorial Asymmetry + 3-Plate Real Photography */}
        <section className="border-b border-[#1D1916]/18">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-6 animate-fade-up">
              <div className="inline-flex items-center gap-3 border-b border-[#B84A27] pb-1.5">
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#B84A27] font-semibold">
                  {lang === "en"
                    ? "Series 04 · West African Handloom"
                    : "Série 04 · Tissage Ouest-Africain"}
                </span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.75rem] font-medium leading-[1.04] tracking-tight text-[#1D1916]">
                {lang === "en" ? (
                  <>
                    Organic cotton dresses, cut from looms that{" "}
                    <em className="italic font-normal text-[#B84A27]">
                      hold real hands.
                    </em>
                  </>
                ) : (
                  <>
                    Le coton biologique tissé main, coupé au rythme des{" "}
                    <em className="italic font-normal text-[#B84A27]">
                      ateliers locaux.
                    </em>
                  </>
                )}
              </h1>

              <p className="text-base sm:text-lg text-[#1D1916]/78 leading-relaxed max-w-xl">
                {lang === "en"
                  ? "Small-batch garments crafted in Korhogo, Djenné, Saint-Louis, and Cotonou using rain-fed cotton, natural indigo, and clay pigments. Order in three clicks with Wave, Orange Money, MTN MoMo, or card."
                  : "Pièces en petite série façonnées entre Korhogo, Djenné, Saint-Louis et Cotonou en coton pluvial, indigo végétal et argile. Commande en 3 clics par Wave, Orange Money, MTN MoMo ou carte."}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#collection"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#B84A27] text-[#F5EFE4] font-mono text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#1D1916] transition-colors"
                >
                  <span>
                    {lang === "en" ? "Shop the Collection" : "Voir la Collection"}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  href="/dossier"
                  className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#1D1916]/30 bg-transparent text-[#1D1916] font-mono text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#1E3448] hover:text-[#F5EFE4] hover:border-[#1E3448] transition-colors"
                >
                  <span>
                    {lang === "en"
                      ? "Read Marketing Dossier"
                      : "Lire l'Étude de Cas"}
                  </span>
                </Link>
              </div>

              {/* Architectural Ledger Proofs */}
              <div className="grid grid-cols-3 border-t border-[#1D1916]/16 pt-5 gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#B84A27]">
                    <Zap className="w-3.5 h-3.5" />
                    <span>{lang === "en" ? "3-Click Pay" : "3 Clics"}</span>
                  </div>
                  <p className="text-xs text-[#1D1916]/75">
                    Wave · Orange Money · Card
                  </p>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#4E614B]">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>{lang === "en" ? "Organic Cotton" : "Coton Bio"}</span>
                  </div>
                  <p className="text-xs text-[#1D1916]/75">
                    {lang === "en" ? "16–26h artisan craft" : "16–26h d'artisanat"}
                  </p>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#1E3448]">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{lang === "en" ? "Care < 1h" : "Réponse < 1h"}</span>
                  </div>
                  <p className="text-xs text-[#1D1916]/75">
                    WhatsApp &amp; Instagram DM
                  </p>
                </div>
              </div>
            </div>

            {/* Right Multi-Photo Editorial Plate */}
            <div className="lg:col-span-6 grid grid-cols-12 gap-3">
              <div className="col-span-8 border border-[#1D1916]/20 bg-[#EAE0CF]">
                <div className="relative aspect-[3/4]">
                  <Image
                    src="/images/hero-ochre-dress.jpg"
                    alt={t(PRODUCTS[0].imageAlt, lang)}
                    fill
                    priority
                    className="object-cover object-top"
                    sizes="(max-width: 1024px) 66vw, 34vw"
                  />
                </div>
                <div className="p-3.5 bg-[#F5EFE4] border-t border-[#1D1916]/16 flex items-center justify-between gap-2">
                  <div>
                    <p className="font-serif text-sm font-semibold">
                      {t(PRODUCTS[0].name, lang)}
                    </p>
                    <p className="font-mono text-[11px] text-[#B84A27] font-semibold">
                      {formatMoney(PRODUCTS[0], currency)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleQuickBuy(PRODUCTS[0])}
                    className="px-3 py-1.5 bg-[#1D1916] text-[#F5EFE4] font-mono text-[10px] uppercase tracking-wider hover:bg-[#B84A27] transition-colors cursor-pointer"
                  >
                    {lang === "en" ? "Order" : "Acheter"}
                  </button>
                </div>
              </div>

              <div className="col-span-4 flex flex-col gap-3">
                <div className="flex-1 relative border border-[#1D1916]/20 overflow-hidden min-h-36">
                  <Image
                    src="/images/craft-baoule-hand.jpg"
                    alt="Artisan hand touching woven Baoulé indigo and rust cotton cloth"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 33vw, 18vw"
                  />
                  <span className="absolute bottom-2 left-2 px-2 py-0.5 bg-[#1D1916]/85 text-[#F5EFE4] font-mono text-[9px] uppercase tracking-wider">
                    Baoulé Weave
                  </span>
                </div>
                <div className="flex-1 relative border border-[#1D1916]/20 overflow-hidden min-h-36">
                  <Image
                    src="/images/textile-bogolan-bamana.jpg"
                    alt="Hand-painted Bamana geometric Bogolan mudcloth"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 33vw, 18vw"
                  />
                  <span className="absolute bottom-2 left-2 px-2 py-0.5 bg-[#1D1916]/85 text-[#F5EFE4] font-mono text-[9px] uppercase tracking-wider">
                    Bogolan Mali
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <WovenBorder />

        {/* SECTION 01 · 6-PIECE CATALOG */}
        <section
          id="collection"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#1D1916]/16">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#B84A27]">
                01 — {lang === "en" ? "Ready-to-Wear Catalog" : "Catalogue Atelier"}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium">
                {lang === "en"
                  ? "Six numbered silhouettes, woven in small batches"
                  : "Six silhouettes numérotées, tissées en petite série"}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Mobile currency switcher */}
              <div className="flex sm:hidden items-center border border-[#1D1916]/22 bg-[#EAE0CF]/60 font-mono text-[11px]">
                {CURRENCY_ORDER.map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setCurrency(code)}
                    className={`px-2.5 py-1.5 cursor-pointer ${
                      currency === code
                        ? "bg-[#B84A27] text-[#F5EFE4] font-semibold"
                        : "text-[#1D1916]"
                    }`}
                  >
                    {code === "XOF" ? "FCFA" : code}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap border border-[#1D1916]/20 divide-x divide-[#1D1916]/16">
                {(["All", "Dresses", "Sets", "Tunics"] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 py-2 font-mono text-[11px] uppercase tracking-wider transition-colors cursor-pointer ${
                      activeCategory === cat
                        ? "bg-[#1D1916] text-[#F5EFE4]"
                        : "bg-[#F5EFE4] text-[#1D1916]/75 hover:bg-[#EAE0CF]"
                    }`}
                  >
                    {t(categoryLabels[cat], lang)}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-8">
            {filteredProducts.map((product) => {
              const currentSize = selectedSizes[product.id] || product.sizes[0];
              return (
                <article
                  key={product.id}
                  className="group border border-[#1D1916]/18 bg-[#F5EFE4] flex flex-col justify-between hover:border-[#B84A27] transition-colors"
                >
                  <div>
                    <div className="relative aspect-[3/4] overflow-hidden bg-[#EAE0CF] border-b border-[#1D1916]/14">
                      <Image
                        src={product.image}
                        alt={t(product.imageAlt, lang)}
                        fill
                        className="object-cover object-top group-hover:scale-[1.02] transition-transform duration-500"
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#F5EFE4]/92 border border-[#1D1916]/20 font-mono text-[10px] uppercase tracking-[0.14em]">
                        {product.weaveHours}h · {product.batchLeft}{" "}
                        {lang === "en" ? "left" : "restantes"}
                      </span>
                    </div>

                    <div className="p-5 space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#1E3448]">
                          {product.origin}
                        </span>
                        <div className="flex items-center gap-1">
                          {product.paletteHexes.map((hex) => (
                            <span
                              key={hex}
                              className="w-2.5 h-2.5 border border-[#1D1916]/25"
                              style={{ backgroundColor: hex }}
                            />
                          ))}
                        </div>
                      </div>

                      <h3 className="font-serif text-xl font-semibold leading-snug">
                        {t(product.name, lang)}
                      </h3>
                      <p className="text-xs font-medium text-[#B84A27]">
                        {t(product.seoSubtitle, lang)}
                      </p>
                      <p className="text-xs text-[#1D1916]/75 leading-relaxed">
                        {t(product.fabricNote, lang)}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-3.5 border-t border-[#1D1916]/12 space-y-3.5 bg-[#EAE0CF]/30">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#1D1916]/65">
                        {lang === "en" ? "Size" : "Taille"}
                      </span>
                      <div className="flex items-center gap-1">
                        {product.sizes.map((sz) => (
                          <button
                            key={sz}
                            type="button"
                            onClick={() =>
                              setSelectedSizes((prev) => ({
                                ...prev,
                                [product.id]: sz,
                              }))
                            }
                            className={`w-7 h-7 font-mono text-[11px] border transition-colors cursor-pointer ${
                              currentSize === sz
                                ? "bg-[#1D1916] text-[#F5EFE4] border-[#1D1916] font-semibold"
                                : "bg-[#F5EFE4] text-[#1D1916]/80 border-[#1D1916]/20 hover:border-[#B84A27]"
                            }`}
                          >
                            {sz}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <span className="block font-mono text-base font-semibold text-[#1D1916]">
                          {formatMoney(product, currency)}
                        </span>
                        {discountUnlocked && (
                          <span className="block font-mono text-[10px] text-[#4E614B]">
                            {formatMoney(product, currency, 0.9)} (-10%)
                          </span>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => handleQuickBuy(product)}
                        className="flex-1 py-2.5 px-4 bg-[#B84A27] text-[#F5EFE4] font-mono text-[11px] uppercase tracking-[0.12em] font-semibold hover:bg-[#1D1916] transition-colors cursor-pointer"
                      >
                        {lang === "en" ? "Order in 3 Clicks" : "Acheter en 3 Clics"}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* SECTION 02 · MACRO TEXTILE & DYE ARCHIVE (4 REAL WEAVES) */}
        <section
          id="materials"
          className="bg-[#EAE0CF]/65 border-y border-[#1D1916]/16 py-16 lg:py-20"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#B84A27]">
                  02 —{" "}
                  {lang === "en"
                    ? "Raw Materials & Regional Weaves"
                    : "Matières Premières & Tissages"}
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium mt-1">
                  {lang === "en"
                    ? "Inside the warp, clay, and fermented indigo"
                    : "Au cœur de la chaîne, de l'argile et de l'indigo"}
                </h2>
              </div>
              <p className="text-xs font-mono text-[#1D1916]/65 max-w-sm">
                {lang === "en"
                  ? "Real textile specimens from Burkina Faso, Mali, and Côte d'Ivoire."
                  : "Échantillons textiles réels du Burkina Faso, du Mali et de Côte d'Ivoire."}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#1D1916]/18 divide-y sm:divide-y-0 sm:divide-x divide-[#1D1916]/18 bg-[#F5EFE4]">
              {TEXTILE_GALLERY.map((item) => (
                <div key={item.image} className="flex flex-col">
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#1D1916]">
                    <Image
                      src={item.image}
                      alt={t(item.title, lang)}
                      fill
                      className="object-cover hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 640px) 100vw, 25vw"
                    />
                  </div>
                  <div className="p-4 space-y-1.5 flex-1">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#B84A27]">
                      {item.origin}
                    </p>
                    <h3 className="font-serif text-lg font-semibold">
                      {t(item.title, lang)}
                    </h3>
                    <p className="text-xs text-[#1D1916]/75 leading-relaxed">
                      {t(item.note, lang)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 03 · WORKSHOP DOCUMENTARY (4 REAL ARTISAN SCENES) */}
        <section
          id="artisans"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-8"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#1D1916]/16 pb-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#B84A27]">
                03 —{" "}
                {lang === "en"
                  ? "Behind the Loom · Artisan Documentary"
                  : "Dans les Ateliers · Savoir-Faire"}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium mt-1">
                {lang === "en"
                  ? "Human hands behind every numbered batch"
                  : "Des mains humaines derrière chaque série numérotée"}
              </h2>
            </div>
            <span className="font-mono text-xs text-[#1E3448]">
              {lang === "en"
                ? "Reels & TikTok storytelling archive"
                : "Archives vidéos Reels & TikTok"}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WORKSHOP_DOCUMENTARY.map((doc) => (
              <div
                key={doc.image}
                className="border border-[#1D1916]/18 bg-[#EAE0CF]/40 flex flex-col"
              >
                <div className="relative aspect-[4/3] overflow-hidden border-b border-[#1D1916]/14">
                  <Image
                    src={doc.image}
                    alt={t(doc.title, lang)}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, 25vw"
                  />
                </div>
                <div className="p-4 space-y-1.5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#B84A27]">
                    {t(doc.tag, lang)}
                  </p>
                  <h3 className="font-serif text-base font-semibold leading-snug">
                    {t(doc.title, lang)}
                  </h3>
                  <p className="text-xs text-[#1D1916]/75 leading-relaxed">
                    {t(doc.caption, lang)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 04 · THE ATELIER LETTER (10% OFF + PORTRAIT) */}
        <section
          id="lead-magnet"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 lg:pb-20"
        >
          <div className="bg-[#1E3448] text-[#F5EFE4] border border-[#1D1916]/25">
            <WovenBorder />
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-4 relative min-h-72 border-b lg:border-b-0 lg:border-r border-[#F5EFE4]/15">
                <Image
                  src="/images/editorial-beaded-portrait.jpg"
                  alt="Editorial portrait in woven cultural dress and handcrafted beaded pendant"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
              </div>

              <div className="lg:col-span-8 p-7 sm:p-10 lg:p-12 flex flex-col justify-center space-y-6">
                <div className="space-y-3">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C88A2E]">
                    {lang === "en"
                      ? "Private Dispatch · -10% First Order"
                      : "Lettre d'Atelier · -10 % Première Commande"}
                  </p>
                  <h2 className="font-serif text-3xl sm:text-4xl font-medium leading-tight">
                    {lang === "en"
                      ? "Receive 10% off your first piece and 48-hour access to fresh dye vats."
                      : "Recevez -10 % sur votre première pièce et l'accès privé 48 h avant nos sorties."}
                  </h2>
                  <p className="text-sm text-[#EAE0CF]/82 max-w-xl leading-relaxed">
                    {lang === "en"
                      ? "Our Mapiro atelier dispatches share upcoming Korhogo and Saint-Louis batches before they open on Instagram, along with welcome code ATELIER10."
                      : "Nos courriers Mapiro présentent les nouvelles séries de Korhogo et Saint-Louis avant Instagram, avec votre code de bienvenue ATELIER10."}
                  </p>
                </div>

                {!discountUnlocked ? (
                  <form
                    onSubmit={handleLeadMagnetSubmit}
                    className="flex flex-col sm:flex-row gap-3 max-w-xl"
                  >
                    <input
                      type="email"
                      required
                      value={leadEmail}
                      onChange={(e) => setLeadEmail(e.target.value)}
                      placeholder="aminata@atelier.com"
                      className="flex-1 px-4 py-3.5 bg-[#F5EFE4] text-[#1D1916] text-sm placeholder:text-[#1D1916]/45 focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="px-6 py-3.5 bg-[#B84A27] text-[#F5EFE4] font-mono text-xs uppercase tracking-[0.14em] font-semibold hover:bg-[#C88A2E] hover:text-[#1D1916] transition-colors cursor-pointer"
                    >
                      {lang === "en" ? "Unlock -10%" : "Activer -10 %"}
                    </button>
                  </form>
                ) : (
                  <div className="bg-[#F5EFE4] text-[#1D1916] p-5 space-y-3 max-w-xl animate-fade-up">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4E614B]">
                        <Check className="w-4 h-4" />
                        {lang === "en"
                          ? "Code ATELIER10 unlocked (-10%)"
                          : "Code ATELIER10 activé (-10 %)"}
                      </span>
                      <button
                        type="button"
                        onClick={() => setShowMapiroPreview(!showMapiroPreview)}
                        className="font-mono text-[11px] underline text-[#B84A27] cursor-pointer"
                      >
                        {showMapiroPreview
                          ? lang === "en"
                            ? "Hide Email"
                            : "Masquer"
                          : lang === "en"
                          ? "Preview Mapiro Email"
                          : "Voir l'Email Mapiro"}
                      </button>
                    </div>
                    {showMapiroPreview && (
                      <div className="bg-[#EAE0CF]/70 p-3.5 text-xs space-y-1 border border-[#1D1916]/12">
                        <p className="font-mono text-[10px] uppercase text-[#1E3448] flex items-center gap-1.5">
                          <Mail className="w-3 h-3" />
                          <span>{t(MAPIRO_EMAILS[0].day, lang)}</span>
                        </p>
                        <p className="font-semibold">
                          {t(MAPIRO_EMAILS[0].subject, lang)}
                        </p>
                        <p className="text-[#1D1916]/75">
                          {t(MAPIRO_EMAILS[0].preview, lang)}
                        </p>
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={() => setIsBagOpen(true)}
                      className="w-full py-2.5 bg-[#1D1916] text-[#F5EFE4] font-mono text-xs uppercase tracking-wider hover:bg-[#B84A27] transition-colors cursor-pointer"
                    >
                      {lang === "en"
                        ? "Open Bag With -10% Applied"
                        : "Ouvrir le Panier (-10 % appliqué)"}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 05 · LOGO SYSTEM & PIGMENT CODES */}
        <section
          id="palette"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 space-y-8"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#1D1916]/16 pb-5">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#B84A27]">
                04 — {lang === "en" ? "House Identity & Color Codes" : "Identité Visuelle & Couleurs"}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium mt-1">
                {lang === "en"
                  ? "Kosa-Art Logo Lockups & Natural Pigment System"
                  : "Logotype Kosa-Art & Nuancier de Pigments"}
              </h2>
            </div>
            <Link
              href="/dossier#question-2"
              className="font-mono text-xs uppercase tracking-[0.14em] text-[#1E3448] hover:text-[#B84A27] transition-colors"
            >
              {lang === "en"
                ? "Full Spec Sheet in Dossier →"
                : "Fiche Technique dans le Dossier →"}
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border border-[#1D1916]/18 divide-y md:divide-y-0 md:divide-x divide-[#1D1916]/18">
            <div className="bg-[#F5EFE4] p-7 flex flex-col justify-between gap-6 loom-weave-bg">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#1D1916]/60">
                01 · {lang === "en" ? "Primary Wordmark" : "Logotype Principal"}
              </span>
              <KosaLogo variant="full" theme="light" />
              <p className="text-xs text-[#1D1916]/75">
                {lang === "en"
                  ? "Wooden shuttle inside an Adinkra-inspired loom diamond."
                  : "Navette de tisserand sertie dans un losange inspiré de l'Adinkra."}
              </p>
            </div>

            <div className="bg-[#1E3448] p-7 flex flex-col justify-between gap-6">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#EAE0CF]/70">
                02 · {lang === "en" ? "Garment Woven Label" : "Étiquette Tissée"}
              </span>
              <KosaLogo variant="seal" theme="dark" />
              <p className="text-xs text-[#EAE0CF]/80">
                {lang === "en"
                  ? "Used on neck labels, packaging wraps, and campaign posters."
                  : "Utilisé sur nos étiquettes de col, emballages et affiches."}
              </p>
            </div>

            <div className="bg-[#B84A27] p-7 flex flex-col justify-between gap-6">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#F5EFE4]/80">
                03 · {lang === "en" ? "Monogram Seal" : "Monogramme Mobile"}
              </span>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-[#1D1916] flex items-center justify-center">
                  <KosaLogo variant="mark" theme="dark" />
                </div>
                <div className="text-[#F5EFE4]">
                  <p className="font-serif text-lg font-semibold">Shuttle Emblem</p>
                  <p className="text-xs text-[#F5EFE4]/80">
                    WhatsApp · Instagram · Tab
                  </p>
                </div>
              </div>
              <p className="text-xs text-[#F5EFE4]/85">
                {lang === "en"
                  ? "Sharp high-contrast stamp for mobile avatars and favicons."
                  : "Symbole net lisible dès 24 px sur WhatsApp Business et mobile."}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 border border-[#1D1916]/18 divide-x divide-y lg:divide-y-0 divide-[#1D1916]/14">
            {BRAND_COLORS.map((swatch) => {
              const isLight =
                swatch.hex === "#F5EFE4" || swatch.hex === "#EAE0CF";
              const isCopied = copiedHex === swatch.hex;
              return (
                <button
                  key={swatch.hex}
                  type="button"
                  onClick={() => handleCopyHex(swatch.hex)}
                  className="text-left bg-[#F5EFE4] hover:bg-[#EAE0CF]/55 transition-colors group cursor-pointer flex flex-col"
                >
                  <div
                    className="h-20 p-2.5 flex items-end justify-between border-b border-[#1D1916]/12"
                    style={{ backgroundColor: swatch.hex }}
                  >
                    <span
                      className={`font-mono text-[11px] font-semibold ${
                        isLight ? "text-[#1D1916]" : "text-[#F5EFE4]"
                      }`}
                    >
                      {isCopied ? (lang === "en" ? "Copied" : "Copié") : swatch.hex}
                    </span>
                    <Copy
                      className={`w-3.5 h-3.5 opacity-60 group-hover:opacity-100 ${
                        isLight ? "text-[#1D1916]" : "text-[#F5EFE4]"
                      }`}
                    />
                  </div>
                  <div className="p-3 space-y-1">
                    <p className="text-xs font-semibold leading-tight">
                      {t(swatch.name, lang)}
                    </p>
                    <p className="text-[10px] text-[#1D1916]/65 leading-snug">
                      {t(swatch.pigmentOrigin, lang)}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </main>

      <button
        type="button"
        onClick={() => setIsConciergeOpen(true)}
        className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 px-4 py-3 bg-[#4E614B] text-[#F5EFE4] font-mono text-xs uppercase tracking-wider shadow-lg hover:bg-[#1E3448] transition-colors cursor-pointer"
      >
        <MessageCircle className="w-4 h-4" />
        <span>{lang === "en" ? "WhatsApp < 1h" : "WhatsApp < 1h"}</span>
      </button>

      <SiteFooter />

      <ExpressCheckoutDrawer
        isOpen={isBagOpen}
        onClose={() => setIsBagOpen(false)}
        items={bag}
        discountUnlocked={discountUnlocked}
        onUnlockDiscount={(email) => {
          setLeadEmail(email);
          setDiscountUnlocked(true);
        }}
        onRemoveItem={handleRemoveBagItem}
        onClearBag={() => setBag([])}
      />

      <WhatsAppConciergeModal
        isOpen={isConciergeOpen}
        onClose={() => setIsConciergeOpen(false)}
        onUnlockDiscount={() => setDiscountUnlocked(true)}
      />
    </div>
  );
}
