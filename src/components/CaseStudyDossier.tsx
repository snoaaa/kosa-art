"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  BarChart3,
  Check,
  Clock,
  Copy,
  Layers,
  Mail,
  MessageCircle,
  Printer,
  Search,
  Smartphone,
  Target,
  TrendingUp,
  UserCheck,
  Video,
} from "lucide-react";
import {
  BRAND_COLORS,
  EXISTING_POSTER_REF,
  FACEBOOK_ADS,
  LINKEDIN_FLOW,
  MAPIRO_EMAILS,
  PERSONA,
  SIX_MONTH_ROADMAP,
  SWOT_MATRIX,
  WHATSAPP_SCENARIOS,
  t,
} from "@/data/kosaData";
import { useLocale } from "@/context/LocaleContext";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { KosaLogo } from "./KosaLogo";
import { WovenBorder } from "./WovenBorder";

function CopyButton({ text, label }: { text: string; label: string }) {
  const { lang } = useLocale();
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-[#1D1916]/22 bg-[#F5EFE4] text-[10px] font-mono uppercase tracking-wider text-[#1D1916] hover:border-[#B84A27] hover:text-[#B84A27] transition-colors cursor-pointer no-print"
    >
      {copied ? (
        <>
          <Check className="w-3 h-3 text-[#4E614B]" />
          <span className="text-[#4E614B]">
            {lang === "en" ? "Copied" : "Copié"}
          </span>
        </>
      ) : (
        <>
          <Copy className="w-3 h-3" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}

export function CaseStudyDossier() {
  const { lang, currency } = useLocale();
  const [activeMapiroIdx, setActiveMapiroIdx] = useState(0);
  const [activeWaIdx, setActiveWaIdx] = useState(0);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  // Interactive KPI Simulator State (FCFA-first, converted cleanly to USD/EUR)
  const [simVisitors, setSimVisitors] = useState(5600);
  const [simCvr, setSimCvr] = useState(1.9);
  const [simAovXOF, setSimAovXOF] = useState(92000);
  const [simAdSpendXOF, setSimAdSpendXOF] = useState(490000);

  const simSales = Math.round(simVisitors * (simCvr / 100));
  const simRevenueXOF = simSales * simAovXOF;
  const simCacXOF = simSales > 0 ? Math.round(simAdSpendXOF / simSales) : 0;
  const simRoas =
    simAdSpendXOF > 0 ? Math.round((simRevenueXOF / simAdSpendXOF) * 10) / 10 : 0;

  const displayCurrencyAmount = (xof: number) => {
    if (currency === "XOF") return `${xof.toLocaleString("fr-FR")} FCFA`;
    if (currency === "USD") return `$${Math.round(xof / 600).toLocaleString("en-US")}`;
    return `€${Math.round(xof / 655).toLocaleString("fr-FR")}`;
  };

  const copySwatch = (hex: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(hex);
    }
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1500);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-16">
        {/* DOSSIER HEADER & INDEX */}
        <section className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-[#1E3448] hover:text-[#B84A27] transition-colors no-print"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>
                {lang === "en"
                  ? "Return to Live Storefront"
                  : "Retour à la Boutique"}
              </span>
            </Link>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#1D1916] text-[#F5EFE4] font-mono text-xs uppercase tracking-wider hover:bg-[#B84A27] transition-colors cursor-pointer no-print"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>
                {lang === "en" ? "Print / Save PDF" : "Imprimer / PDF"}
              </span>
            </button>
          </div>

          <div className="border border-[#1D1916]/20 bg-[#EAE0CF]/55">
            <WovenBorder />
            <div className="p-6 sm:p-10 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1D1916]/14 pb-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B84A27] font-semibold">
                  {lang === "en"
                    ? "Practical Case Study · Handcrafted E-Commerce Strategy"
                    : "Étude de Cas Pratique · Lancement E-Commerce Artisanal"}
                </span>
                <span className="px-3 py-1 bg-[#1E3448] text-[#F5EFE4] font-mono text-[11px]">
                  Kosa-Art · 5 → 100+ {lang === "en" ? "Orders/Mo" : "Ventes/Mois"}
                </span>
              </div>

              <h1 className="font-serif text-3xl sm:text-5xl font-medium leading-tight max-w-4xl">
                {lang === "en"
                  ? "Scaling Kosa-Art from 5 Instagram DM sales to 100 monthly orders in 6 months."
                  : "Propulser Kosa-Art de 5 ventes par mois sur Instagram à 100 ventes mensuelles en 6 mois."}
              </h1>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#1D1916]/18 divide-y sm:divide-y-0 sm:divide-x divide-[#1D1916]/16 bg-[#F5EFE4]">
                <div className="p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#1D1916]/60">
                    {lang === "en" ? "Starting Problem" : "Situation Initiale"}
                  </p>
                  <p className="font-serif text-2xl font-semibold mt-1 text-[#B84A27]">
                    5 {lang === "en" ? "sales / mo" : "ventes / mois"}
                  </p>
                  <p className="text-xs text-[#1D1916]/70 mt-1">
                    {lang === "en"
                      ? "Instagram DM only & slow website"
                      : "DM Instagram & site peu optimisé"}
                  </p>
                </div>
                <div className="p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#1D1916]/60">
                    {lang === "en" ? "6-Month Goal" : "Objectif 6 Mois"}
                  </p>
                  <p className="font-serif text-2xl font-semibold mt-1 text-[#4E614B]">
                    100+ {lang === "en" ? "sales / mo" : "ventes / mois"}
                  </p>
                  <p className="text-xs text-[#1D1916]/70 mt-1">
                    {lang === "en"
                      ? "20x growth + 2,950 email database"
                      : "Croissance x20 + base 2 950 emails"}
                  </p>
                </div>
                <div className="p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#1D1916]/60">
                    {lang === "en" ? "Conversion Target" : "Taux de Conversion"}
                  </p>
                  <p className="font-serif text-2xl font-semibold mt-1 text-[#1E3448]">
                    1.5% – 2.0%
                  </p>
                  <p className="text-xs text-[#1D1916]/70 mt-1">
                    {lang === "en"
                      ? "3-click Systeme.io & Mobile Money"
                      : "Tunnel 3 clics Wave / Orange / Carte"}
                  </p>
                </div>
                <div className="p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#1D1916]/60">
                    {lang === "en" ? "Social Care SLA" : "Service Client Social"}
                  </p>
                  <p className="font-serif text-2xl font-semibold mt-1 text-[#1D1916]">
                    &lt; 60 min
                  </p>
                  <p className="text-xs text-[#1D1916]/70 mt-1">
                    Mapiro + WhatsApp Business + IG
                  </p>
                </div>
              </div>

              <nav className="flex flex-wrap gap-2 pt-1 no-print" aria-label="Dossier Sections">
                {[
                  {
                    href: "#swot",
                    label: lang === "en" ? "01 · Context & SWOT" : "01 · Contexte & SWOT",
                  },
                  {
                    href: "#strategy",
                    label: lang === "en" ? "02 · Digital Plan" : "02 · Stratégie Digitale",
                  },
                  {
                    href: "#question-1",
                    label: lang === "en" ? "03 · Persona (Q1)" : "03 · Persona (Q1)",
                  },
                  {
                    href: "#question-2",
                    label: lang === "en" ? "04 · Logo & Palette (Q2)" : "04 · Logo & Charte (Q2)",
                  },
                  {
                    href: "#question-3",
                    label: lang === "en" ? "05 · Ads, LinkedIn & WhatsApp (Q3)" : "05 · Campagnes & Automation (Q3)",
                  },
                  {
                    href: "#kpis",
                    label: lang === "en" ? "06 · KPIs & Simulator" : "06 · KPIs & Simulateur",
                  },
                ].map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="px-3.5 py-1.5 bg-[#F5EFE4] border border-[#1D1916]/20 text-xs font-mono hover:border-[#B84A27] hover:text-[#B84A27] transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>
          </div>
        </section>

        {/* 01 · DIGITAL SWOT DIAGNOSTIC */}
        <section id="swot" className="space-y-6 print-break">
          <div className="border-b border-[#1D1916]/16 pb-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B84A27]">
              {lang === "en"
                ? "Part 1 & 2 · Context & Diagnostic"
                : "Parties 1 & 2 · Brief & Diagnostic"}
            </p>
            <h2 className="font-serif text-3xl font-medium mt-1">
              {lang === "en" ? "Digital SWOT Matrix" : "Matrice SWOT Digitale"}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border border-[#1D1916]/18 divide-y md:divide-y-0 md:divide-x divide-[#1D1916]/18">
            <div className="bg-[#4E614B]/8 p-6 space-y-3 border-b border-[#1D1916]/18">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#2F402D] font-semibold">
                  {lang === "en" ? "Forces / Strengths" : "Forces (Interne +)"}
                </span>
                <span className="px-2 py-0.5 bg-[#4E614B] text-[#F5EFE4] font-mono text-[10px]">
                  S
                </span>
              </div>
              <ul className="space-y-2.5 text-sm text-[#1D1916]/85">
                {SWOT_MATRIX.strengths.map((item, i) => (
                  <li key={i} className="flex gap-2.5">
                    <span className="font-mono text-xs text-[#4E614B] mt-0.5">0{i + 1}</span>
                    <span>{t(item, lang)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#B84A27]/8 p-6 space-y-3 border-b border-[#1D1916]/18">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#98391C] font-semibold">
                  {lang === "en" ? "Weaknesses" : "Faiblesses (Interne -)"}
                </span>
                <span className="px-2 py-0.5 bg-[#B84A27] text-[#F5EFE4] font-mono text-[10px]">
                  W
                </span>
              </div>
              <ul className="space-y-2.5 text-sm text-[#1D1916]/85">
                {SWOT_MATRIX.weaknesses.map((item, i) => (
                  <li key={i} className="flex gap-2.5">
                    <span className="font-mono text-xs text-[#B84A27] mt-0.5">0{i + 1}</span>
                    <span>{t(item, lang)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#C88A2E]/10 p-6 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#7D5314] font-semibold">
                  {lang === "en" ? "Opportunities" : "Opportunités (Externe +)"}
                </span>
                <span className="px-2 py-0.5 bg-[#C88A2E] text-[#1D1916] font-mono text-[10px] font-semibold">
                  O
                </span>
              </div>
              <ul className="space-y-2.5 text-sm text-[#1D1916]/85">
                {SWOT_MATRIX.opportunities.map((item, i) => (
                  <li key={i} className="flex gap-2.5">
                    <span className="font-mono text-xs text-[#9E6919] mt-0.5">0{i + 1}</span>
                    <span>{t(item, lang)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#1E3448]/8 p-6 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#1E3448] font-semibold">
                  {lang === "en" ? "Threats" : "Menaces (Externe -)"}
                </span>
                <span className="px-2 py-0.5 bg-[#1E3448] text-[#F5EFE4] font-mono text-[10px]">
                  T
                </span>
              </div>
              <ul className="space-y-2.5 text-sm text-[#1D1916]/85">
                {SWOT_MATRIX.threats.map((item, i) => (
                  <li key={i} className="flex gap-2.5">
                    <span className="font-mono text-xs text-[#1E3448] mt-0.5">0{i + 1}</span>
                    <span>{t(item, lang)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 02 · DIGITAL STRATEGY ACTION PLAN */}
        <section id="strategy" className="space-y-8 print-break">
          <div className="border-b border-[#1D1916]/16 pb-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B84A27]">
              {lang === "en" ? "Part 3 · Action Plan" : "Partie 3 · Plan d'Action"}
            </p>
            <h2 className="font-serif text-3xl font-medium mt-1">
              {lang === "en"
                ? "Attract, Convert & Build Loyalty"
                : "Attirer, Convertir & Fidéliser"}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 border border-[#1D1916]/18 divide-y lg:divide-y-0 lg:divide-x divide-[#1D1916]/18 bg-[#EAE0CF]/40">
            {/* A. Attracting */}
            <div className="p-6 space-y-4">
              <div className="flex items-center gap-2 text-[#B84A27]">
                <Search className="w-4 h-4" />
                <span className="font-mono text-xs uppercase tracking-[0.16em] font-semibold">
                  {lang === "en" ? "A. Attracting (Traffic)" : "A. Attirer (Acquisition)"}
                </span>
              </div>
              <div className="space-y-3">
                <div className="bg-[#F5EFE4] p-3.5 border border-[#1D1916]/14 space-y-1">
                  <p className="font-semibold text-xs">
                    {lang === "en" ? "SEO · Product Page Optimization" : "SEO · Fiches Produits"}
                  </p>
                  <p className="text-xs text-[#1D1916]/75">
                    {lang === "en"
                      ? 'Targeted long-tail keywords ("handcrafted dress made of organic cotton"), structured JSON-LD Product data, fast mobile page load.'
                      : 'Mots-clés ciblés (« robe artisanale en coton biologique »), données structurées JSON-LD et chargement mobile rapide.'}
                  </p>
                </div>
                <div className="bg-[#F5EFE4] p-3.5 border border-[#1D1916]/14 space-y-1">
                  <p className="font-semibold text-xs flex items-center gap-1.5">
                    <Video className="w-3.5 h-3.5 text-[#1E3448]" />
                    <span>SMO · Reels &amp; TikTok</span>
                  </p>
                  <p className="text-xs text-[#1D1916]/75">
                    {lang === "en"
                      ? "3 short weekly behind-the-scenes clips from weaving looms and clay dye vats to create authentic emotional reach."
                      : "3 vidéos coulisses par semaine (métiers à tisser, peinture bogolan, coupe) pour générer de l'émotion organique."}
                  </p>
                </div>
                <div className="bg-[#F5EFE4] p-3.5 border border-[#1D1916]/14 space-y-1">
                  <p className="font-semibold text-xs flex items-center gap-1.5">
                    <Target className="w-3.5 h-3.5 text-[#4E614B]" />
                    <span>SEA · Google Ads</span>
                  </p>
                  <p className="text-xs text-[#1D1916]/75">
                    {lang === "en"
                      ? "Small high-intent search campaign capturing buyers already searching for handmade organic cotton dresses."
                      : "Campagne ciblée à petit budget sur Google Ads pour capter l'intention d'achat immédiate."}
                  </p>
                </div>
              </div>
            </div>

            {/* B. Converting */}
            <div className="p-6 space-y-4">
              <div className="flex items-center gap-2 text-[#1E3448]">
                <Layers className="w-4 h-4" />
                <span className="font-mono text-xs uppercase tracking-[0.16em] font-semibold">
                  {lang === "en" ? "B. Converting (CRO)" : "B. Convertir (CRO)"}
                </span>
              </div>
              <div className="space-y-3">
                <div className="bg-[#F5EFE4] p-3.5 border border-[#1D1916]/14 space-y-2">
                  <p className="font-semibold text-xs">
                    {lang === "en" ? "3-Click Sales Funnel Redesign" : "Tunnel de Vente en 3 Clics"}
                  </p>
                  <ol className="text-xs text-[#1D1916]/80 space-y-1 list-decimal list-inside">
                    <li>{lang === "en" ? "Choose size on garment card" : "Choisir la taille sur la carte"}</li>
                    <li>{lang === "en" ? "Pick Wave, Orange Money, MoMo or Systeme.io Card" : "Payer via Wave, Orange Money, MoMo ou Systeme.io"}</li>
                    <li>{lang === "en" ? "Instant order + WhatsApp receipt" : "Confirmation et suivi WhatsApp"}</li>
                  </ol>
                </div>
                <div className="bg-[#1E3448] text-[#F5EFE4] p-3.5 space-y-1.5">
                  <p className="font-semibold text-xs text-[#C88A2E]">
                    {lang === "en"
                      ? "Lead Magnet · -10% First Order (ATELIER10)"
                      : "Lead Magnet · -10 % Première Commande"}
                  </p>
                  <p className="text-xs text-[#EAE0CF]/85 leading-relaxed">
                    {lang === "en"
                      ? "Captures visitor email before exit to reduce cart abandonment and feed Mapiro nurture sequences."
                      : "Collecte l'adresse email contre -10 % pour réduire l'abandon de panier et alimenter Mapiro."}
                  </p>
                </div>
                <Link
                  href="/"
                  className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#B84A27] hover:underline no-print"
                >
                  <span>
                    {lang === "en" ? "Test 3-click flow on homepage" : "Tester sur la page d'accueil"}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* C. Loyalty + Mapiro */}
            <div className="p-6 space-y-4">
              <div className="flex items-center gap-2 text-[#4E614B]">
                <Mail className="w-4 h-4" />
                <span className="font-mono text-xs uppercase tracking-[0.16em] font-semibold">
                  {lang === "en" ? "C. Building Loyalty (Retention)" : "C. Fidéliser (Rétention)"}
                </span>
              </div>
              <div className="space-y-3 text-xs">
                <div className="bg-[#F5EFE4] p-3.5 border border-[#1D1916]/14 space-y-2">
                  <p className="font-semibold">
                    {lang === "en" ? "Mapiro Automated Email Sequence" : "Séquence Email Automatisée Mapiro"}
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {MAPIRO_EMAILS.map((em, idx) => (
                      <button
                        key={em.day.en}
                        type="button"
                        onClick={() => setActiveMapiroIdx(idx)}
                        className={`px-2 py-1 font-mono text-[10px] border cursor-pointer transition-colors ${
                          activeMapiroIdx === idx
                            ? "bg-[#1D1916] text-[#F5EFE4] border-[#1D1916]"
                            : "bg-[#EAE0CF] text-[#1D1916]/80 border-[#1D1916]/15"
                        }`}
                      >
                        {t(em.day, lang).split(" · ")[0]}
                      </button>
                    ))}
                  </div>
                  <div className="pt-1.5 space-y-1 border-t border-[#1D1916]/12">
                    <p className="font-semibold text-[#B84A27]">
                      {t(MAPIRO_EMAILS[activeMapiroIdx].subject, lang)}
                    </p>
                    <p className="text-[#1D1916]/78 whitespace-pre-line max-h-36 overflow-y-auto leading-relaxed">
                      {t(MAPIRO_EMAILS[activeMapiroIdx].body, lang)}
                    </p>
                  </div>
                </div>

                <div className="bg-[#4E614B]/12 border border-[#4E614B]/35 p-3.5 space-y-1">
                  <p className="font-semibold flex items-center gap-1.5 text-[#2F402D]">
                    <Clock className="w-3.5 h-3.5" />
                    <span>
                      {lang === "en"
                        ? "Social Care SLA < 1 Hour"
                        : "Service Client Social < 1 Heure"}
                    </span>
                  </p>
                  <p className="text-[#1D1916]/80">
                    {lang === "en"
                      ? "Instagram DM & WhatsApp Business replies under 60 minutes for measurements and courier updates."
                      : "Réponse aux messages Instagram et WhatsApp Business en moins d'une heure."}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 03 · QUESTION 1: PERSONA */}
        <section id="question-1" className="space-y-6 print-break">
          <div className="border-b border-[#1D1916]/16 pb-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B84A27]">
              {lang === "en"
                ? "Specific Question 1 · Ideal Customer Persona"
                : "Question Spécifique 1 · Persona Client Idéal"}
            </p>
            <h2 className="font-serif text-3xl font-medium mt-1">
              {PERSONA.name}, {PERSONA.age} — {t(PERSONA.role, lang)}
            </h2>
          </div>

          <div className="border border-[#1D1916]/20 bg-[#F5EFE4]">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-4 bg-[#EAE0CF]/65 p-6 sm:p-8 flex flex-col justify-between gap-6 border-b lg:border-b-0 lg:border-r border-[#1D1916]/16">
                <div className="space-y-4">
                  <div className="relative aspect-[4/3] border border-[#1D1916]/18 overflow-hidden">
                    <Image
                      src="/images/persona-aminata.jpg"
                      alt="Aminata Diallo, Kosa-Art ideal customer persona"
                      fill
                      className="object-cover object-top"
                      sizes="(max-width: 1024px) 100vw, 33vw"
                    />
                  </div>
                  <div>
                    <div className="flex items-center justify-between">
                      <h3 className="font-serif text-2xl font-semibold">
                        {PERSONA.name}
                      </h3>
                      <span className="font-mono text-xs px-2.5 py-0.5 bg-[#1D1916] text-[#F5EFE4]">
                        {PERSONA.age} {lang === "en" ? "yrs" : "ans"}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-[#B84A27] mt-0.5">
                      {t(PERSONA.role, lang)}
                    </p>
                    <p className="text-xs text-[#1D1916]/72 mt-1">
                      {t(PERSONA.location, lang)}
                    </p>
                  </div>
                </div>

                <blockquote className="bg-[#F5EFE4] border-l-3 border-[#B84A27] p-4 text-xs italic leading-relaxed text-[#1D1916]/85">
                  &ldquo;{t(PERSONA.quote, lang)}&rdquo;
                </blockquote>
              </div>

              <div className="lg:col-span-8 p-6 sm:p-8 space-y-6">
                <div className="space-y-2">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#1E3448] flex items-center gap-1.5">
                    <UserCheck className="w-3.5 h-3.5" />
                    <span>{t(PERSONA.income, lang)}</span>
                  </p>
                  <p className="text-sm text-[#1D1916]/82 leading-relaxed">
                    {t(PERSONA.bio, lang)}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="bg-[#EAE0CF]/45 p-4 space-y-2 border border-[#1D1916]/14">
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#4E614B] font-semibold">
                      {lang === "en" ? "Goals & Desires" : "Objectifs & Attentes"}
                    </p>
                    <ul className="space-y-2 text-xs text-[#1D1916]/85">
                      {PERSONA.goals.map((g, i) => (
                        <li key={i} className="flex gap-2">
                          <span className="text-[#4E614B]">•</span>
                          <span>{t(g, lang)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-[#B84A27]/8 p-4 space-y-2 border border-[#B84A27]/25">
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#B84A27] font-semibold">
                      {lang === "en" ? "Pain Points & Friction" : "Freins & Frustrations"}
                    </p>
                    <ul className="space-y-2 text-xs text-[#1D1916]/85">
                      {PERSONA.frustrations.map((f, i) => (
                        <li key={i} className="flex gap-2">
                          <span className="text-[#B84A27]">•</span>
                          <span>{t(f, lang)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#1D1916]/65">
                      {lang === "en" ? "Media & Channels" : "Canaux Pratiqués"}
                    </p>
                    <div className="space-y-2">
                      {PERSONA.channels.map((c) => (
                        <div
                          key={c.name}
                          className="flex flex-col px-3 py-2 bg-[#EAE0CF]/50 border border-[#1D1916]/12 text-xs"
                        >
                          <span className="font-semibold">{c.name}</span>
                          <span className="text-[#1D1916]/70 text-[11px]">
                            {t(c.share, lang)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#1D1916]/65">
                      {lang === "en" ? "What Converts Her" : "Déclencheurs d'Achat"}
                    </p>
                    <div className="space-y-2">
                      {PERSONA.triggers.map((tr, i) => (
                        <div
                          key={i}
                          className="px-3 py-2.5 bg-[#1E3448] text-[#F5EFE4] text-xs leading-snug"
                        >
                          {t(tr, lang)}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 04 · QUESTION 2: BRAND & WEBSITE MODEL */}
        <section id="question-2" className="space-y-6 print-break">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#1D1916]/16 pb-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B84A27]">
                {lang === "en"
                  ? "Specific Question 2 · Homepage Model, Logo & Color Codes"
                  : "Question Spécifique 2 · Maquette Accueil, Logo & Codes Couleurs"}
              </p>
              <h2 className="font-serif text-3xl font-medium mt-1">
                {lang === "en"
                  ? "Visual Identity & Brand Guidelines"
                  : "Identité Visuelle & Charte Graphique"}
              </h2>
            </div>
            <Link
              href="/"
              className="px-4 py-2 bg-[#B84A27] text-[#F5EFE4] font-mono text-xs uppercase tracking-wider hover:bg-[#1D1916] transition-colors no-print"
            >
              {lang === "en" ? "View Live Homepage →" : "Voir la Maquette Live →"}
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 border border-[#1D1916]/18 bg-[#EAE0CF]/55 p-6 space-y-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#1E3448]">
                {lang === "en"
                  ? "Logo Construction · Shuttle & Loom Diamond"
                  : "Construction du Logo · Navette & Losange"}
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#F5EFE4] p-5 flex items-center justify-center border border-[#1D1916]/14">
                  <KosaLogo variant="seal" theme="light" />
                </div>
                <div className="bg-[#1D1916] p-5 flex items-center justify-center">
                  <KosaLogo variant="seal" theme="dark" />
                </div>
              </div>
              <p className="text-xs text-[#1D1916]/80 leading-relaxed">
                {lang === "en"
                  ? "The Kosa-Art mark pairs a weaver's wooden shuttle inside two Adinkra-inspired loom diamonds with a terracotta thread core—legible from garment neck labels to WhatsApp avatars."
                  : "L'emblème Kosa-Art unit une navette de tisserand à un double losange inspiré des symboles Adinkra, centré sur un fil terre cuite lisible de l'étiquette textile jusqu'à WhatsApp."}
              </p>
              <div className="bg-[#F5EFE4] p-4 border border-[#1D1916]/12 text-xs space-y-1">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#B84A27]">
                  {lang === "en" ? "Typography System" : "Typographie"}
                </p>
                <p>
                  <strong className="font-serif text-sm">Fraunces</strong> +{" "}
                  <strong>Plus Jakarta Sans</strong> +{" "}
                  <code className="font-mono">IBM Plex Mono</code>
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 border border-[#1D1916]/18 bg-[#F5EFE4] overflow-hidden">
              <div className="px-5 py-3.5 bg-[#EAE0CF]/70 border-b border-[#1D1916]/14 flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em]">
                  {lang === "en"
                    ? "Color Codes (Click Hex to Copy)"
                    : "Codes Couleurs (Cliquer pour copier)"}
                </span>
                <span className="font-mono text-[11px] text-[#1D1916]/60">
                  7 Pigments
                </span>
              </div>
              <div className="divide-y divide-[#1D1916]/12">
                {BRAND_COLORS.map((c) => (
                  <div
                    key={c.hex}
                    className="px-5 py-3 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 text-xs"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className="w-8 h-8 border border-[#1D1916]/22 shrink-0"
                        style={{ backgroundColor: c.hex }}
                      />
                      <div>
                        <p className="font-semibold text-[#1D1916]">
                          {t(c.name, lang)}
                        </p>
                        <p className="text-[11px] text-[#1D1916]/68">
                          {t(c.role, lang)}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 font-mono text-[11px]">
                      <span className="hidden md:inline text-[#1D1916]/60">
                        RGB({c.rgb})
                      </span>
                      <button
                        type="button"
                        onClick={() => copySwatch(c.hex)}
                        className="px-2.5 py-1 bg-[#EAE0CF]/75 border border-[#1D1916]/20 hover:border-[#B84A27] cursor-pointer"
                      >
                        {copiedHex === c.hex
                          ? lang === "en"
                            ? "Copied"
                            : "Copié"
                          : c.hex}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 05 · QUESTION 3: MULTICHANNEL AUTOMATION */}
        <section id="question-3" className="space-y-8 print-break">
          <div className="border-b border-[#1D1916]/16 pb-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B84A27]">
              {lang === "en"
                ? "Specific Question 3 · Multichannel Prospecting Automation"
                : "Question Spécifique 3 · Automatisation Multicanal"}
            </p>
            <h2 className="font-serif text-3xl font-medium mt-1">
              {lang === "en"
                ? "Facebook Ads (Offers, Reminders & SMS), Campaign Poster, LinkedIn & WhatsApp Business"
                : "Publicités Facebook (Offres, Rappels & SMS), Affiche, LinkedIn & WhatsApp Business"}
            </h2>
          </div>

          {/* A. 2 Targeted Facebook Ads */}
          <div className="space-y-4">
            <h3 className="font-serif text-2xl font-medium">
              {lang === "en"
                ? "A. Two Targeted Facebook Advertising Campaigns"
                : "A. Deux Campagnes Publicitaires Facebook Ciblées"}
            </h3>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {FACEBOOK_ADS.map((ad) => (
                <div
                  key={ad.id}
                  className="border border-[#1D1916]/18 bg-[#EAE0CF]/42 p-5 sm:p-6 space-y-5 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#B84A27] font-semibold">
                        {t(ad.label, lang)}
                      </span>
                      <p className="text-xs text-[#1D1916]/78">
                        <strong>{lang === "en" ? "Audience:" : "Cible :"}</strong>{" "}
                        {t(ad.objective, lang)}
                      </p>
                      <p className="text-[11px] font-mono text-[#1E3448]">
                        {t(ad.budgetSplit, lang)}
                      </p>
                    </div>

                    {/* Facebook Feed Card */}
                    <div className="bg-[#FFFFFF] border border-[#1D1916]/18">
                      <div className="px-4 py-3 flex items-center justify-between border-b border-[#1D1916]/10">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 bg-[#1D1916] flex items-center justify-center">
                            <KosaLogo variant="mark" theme="dark" className="scale-75" />
                          </div>
                          <div>
                            <p className="text-xs font-bold text-[#1D1916]">
                              Kosa-Art Atelier
                            </p>
                            <p className="text-[10px] text-[#1D1916]/55">
                              {lang === "en" ? "Sponsored" : "Sponsorisé"}
                            </p>
                          </div>
                        </div>
                        <CopyButton
                          text={t(ad.primaryText, lang)}
                          label={lang === "en" ? "Copy Ad" : "Copier"}
                        />
                      </div>

                      <div className="px-4 py-3 text-xs text-[#1D1916]/88 whitespace-pre-line leading-relaxed">
                        {t(ad.primaryText, lang)}
                      </div>

                      <div className="relative aspect-[4/4] bg-[#EAE0CF]">
                        <Image
                          src={ad.image}
                          alt={t(ad.headline, lang)}
                          fill
                          className="object-cover object-top"
                          sizes="(max-width: 1024px) 100vw, 45vw"
                        />
                      </div>

                      <div className="px-4 py-3 bg-[#F5EFE4] flex items-center justify-between gap-3 border-t border-[#1D1916]/12">
                        <div className="min-w-0">
                          <p className="text-[10px] font-mono uppercase text-[#1D1916]/55">
                            kosa-art.vercel.app
                          </p>
                          <p className="text-xs font-bold text-[#1D1916] truncate">
                            {t(ad.headline, lang)}
                          </p>
                          <p className="text-[11px] text-[#1D1916]/70 truncate">
                            {t(ad.description, lang)}
                          </p>
                        </div>
                        <span className="shrink-0 px-3 py-1.5 bg-[#B84A27] text-[#F5EFE4] font-mono text-[10px] uppercase tracking-wider font-semibold">
                          {t(ad.cta, lang)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Reminder Ad + SMS */}
                  <div className="space-y-3">
                    <div className="bg-[#F5EFE4] border border-[#1D1916]/15 p-3.5 space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#1E3448] font-semibold">
                          {t(ad.reminderTitle, lang)}
                        </span>
                        <CopyButton
                          text={t(ad.reminderCopy, lang)}
                          label={lang === "en" ? "Copy" : "Copier"}
                        />
                      </div>
                      <p className="text-xs text-[#1D1916]/82 leading-relaxed">
                        {t(ad.reminderCopy, lang)}
                      </p>
                    </div>

                    <div className="bg-[#1E3448] text-[#F5EFE4] p-3.5 space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#C88A2E] flex items-center gap-1.5">
                          <Smartphone className="w-3 h-3" />
                          <span>
                            {lang === "en"
                              ? "Automated SMS Reminder"
                              : "Message SMS Automatisé"}
                          </span>
                        </span>
                        <CopyButton
                          text={t(ad.smsMessage, lang)}
                          label="SMS"
                        />
                      </div>
                      <p className="text-xs text-[#EAE0CF] leading-relaxed font-mono">
                        {t(ad.smsMessage, lang)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* B. Existing Campaign Poster + C. LinkedIn + D. WhatsApp Business */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Existing Poster Asset */}
            <div className="lg:col-span-4 bg-[#1D1916] text-[#F5EFE4] border border-[#1D1916]/25">
              <WovenBorder />
              <div className="p-6 space-y-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C88A2E]">
                    {lang === "en" ? "Existing Page Poster" : "Affiche Existante"}
                  </span>
                  <KosaLogo variant="mark" theme="dark" className="scale-75" />
                </div>

                <div className="relative aspect-[3/4] border border-[#F5EFE4]/18 overflow-hidden">
                  <Image
                    src="/images/hero-ochre-dress.jpg"
                    alt="Harmattan Atelier Campaign Poster"
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 1024px) 100vw, 30vw"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1D1916] via-[#1D1916]/85 to-transparent p-4 space-y-1">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#C88A2E]">
                      {t(EXISTING_POSTER_REF.title, lang)}
                    </p>
                    <p className="font-serif text-lg font-medium leading-tight">
                      {t(EXISTING_POSTER_REF.subtitle, lang)}
                    </p>
                  </div>
                </div>

                <p className="text-xs text-[#EAE0CF]/80 leading-relaxed">
                  {t(EXISTING_POSTER_REF.caption, lang)}
                </p>

                <ul className="space-y-1.5 text-[11px] font-mono text-[#EAE0CF]/75 border-t border-[#F5EFE4]/15 pt-3">
                  {EXISTING_POSTER_REF.specs.map((s, idx) => (
                    <li key={idx}>• {t(s, lang)}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-6">
              {/* LinkedIn Sequence */}
              <div className="border border-[#1D1916]/18 bg-[#F5EFE4] p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-[#1E3448]">
                    <span className="inline-flex items-center justify-center w-5 h-5 bg-[#1E3448] text-[#F5EFE4] font-mono text-[11px] font-bold">
                      in
                    </span>
                    <h3 className="font-serif text-xl font-semibold">
                      {lang === "en"
                        ? "B. LinkedIn Post & Automated Prospecting DMs"
                        : "B. Post LinkedIn & Séquences de Messages"}
                    </h3>
                  </div>
                  <CopyButton
                    text={t(LINKEDIN_FLOW.existingPostCaption, lang)}
                    label={lang === "en" ? "Copy Post" : "Copier Post"}
                  />
                </div>

                <div className="bg-[#EAE0CF]/55 border border-[#1D1916]/14 p-4 text-xs whitespace-pre-line leading-relaxed text-[#1D1916]/85">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#B84A27] block mb-1.5">
                    {lang === "en"
                      ? "Existing Company Post Paired With Poster"
                      : "Publication LinkedIn liée à l'affiche"}
                  </span>
                  {t(LINKEDIN_FLOW.existingPostCaption, lang)}
                </div>

                <div className="space-y-3">
                  {LINKEDIN_FLOW.dmSteps.map((dm, idx) => (
                    <div
                      key={idx}
                      className="border border-[#1D1916]/15 bg-[#F5EFE4] p-4 space-y-1.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[#1E3448]">
                          {t(dm.step, lang)}
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[10px] text-[#1D1916]/60">
                            {t(dm.timing, lang)}
                          </span>
                          <CopyButton
                            text={t(dm.message, lang)}
                            label={lang === "en" ? "Copy DM" : "Copier DM"}
                          />
                        </div>
                      </div>
                      <p className="text-xs text-[#1D1916]/85 leading-relaxed">
                        {t(dm.message, lang)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* WhatsApp Business Simulator */}
              <div className="border border-[#1D1916]/18 bg-[#EAE0CF]/45 p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-[#2F402D]">
                    <MessageCircle className="w-4 h-4 text-[#4E614B]" />
                    <h3 className="font-serif text-xl font-semibold">
                      {lang === "en"
                        ? "C. WhatsApp Business Automation (< 1h SLA · Poster Replies)"
                        : "C. Automatisation WhatsApp Business (< 1h · Réponse Affiche)"}
                    </h3>
                  </div>
                  <CopyButton
                    text={t(WHATSAPP_SCENARIOS[activeWaIdx].automatedReply, lang)}
                    label={lang === "en" ? "Copy Reply" : "Copier Réponse"}
                  />
                </div>

                <div className="flex flex-wrap gap-2">
                  {WHATSAPP_SCENARIOS.map((sc, idx) => (
                    <button
                      key={sc.id}
                      type="button"
                      onClick={() => setActiveWaIdx(idx)}
                      className={`px-3 py-1.5 text-xs font-mono border cursor-pointer transition-colors ${
                        activeWaIdx === idx
                          ? "bg-[#4E614B] text-[#F5EFE4] border-[#4E614B]"
                          : "bg-[#F5EFE4] text-[#1D1916]/80 border-[#1D1916]/18"
                      }`}
                    >
                      {t(sc.label, lang)}
                    </button>
                  ))}
                </div>

                <div className="bg-[#F5EFE4] border border-[#1D1916]/15 p-4 space-y-3">
                  <div className="ml-auto max-w-[85%] bg-[#1D1916] text-[#F5EFE4] p-3.5 text-xs leading-relaxed">
                    <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#C88A2E] block mb-1">
                      {lang === "en" ? "Client Message" : "Message Cliente"}
                    </span>
                    {t(WHATSAPP_SCENARIOS[activeWaIdx].customerTrigger, lang)}
                  </div>

                  <div className="mr-auto max-w-[92%] bg-[#4E614B]/10 border border-[#4E614B]/30 p-4 text-xs leading-relaxed whitespace-pre-line">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5 font-mono text-[10px] text-[#2F402D]">
                      <span>{t(WHATSAPP_SCENARIOS[activeWaIdx].slaBadge, lang)}</span>
                      <span>{t(WHATSAPP_SCENARIOS[activeWaIdx].followUpAction, lang)}</span>
                    </div>
                    {t(WHATSAPP_SCENARIOS[activeWaIdx].automatedReply, lang)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 06 · KPIS & INTERACTIVE 6-MONTH SIMULATOR */}
        <section id="kpis" className="space-y-8 print-break">
          <div className="border-b border-[#1D1916]/16 pb-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B84A27]">
              {lang === "en"
                ? "Part 4 · Performance Monitoring (KPIs)"
                : "Partie 4 · Suivi de Performance (KPIs)"}
            </p>
            <h2 className="font-serif text-3xl font-medium mt-1">
              {lang === "en"
                ? "GA4 Traffic, Conversion Rate (1.5%–2%), CAC & ROAS Simulator"
                : "Trafic GA4, Taux de Conversion (1,5 %–2 %), CAC & Simulateur ROAS"}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 bg-[#1E3448] text-[#F5EFE4] p-6 sm:p-7 space-y-5 border border-[#1D1916]/25">
              <div className="flex items-center gap-2 text-[#C88A2E]">
                <BarChart3 className="w-4 h-4" />
                <span className="font-mono text-xs uppercase tracking-[0.16em]">
                  {lang === "en" ? "Month 6 Interactive Controls" : "Simulateur Objectif Mois 6"}
                </span>
              </div>

              <div className="space-y-4 text-xs">
                <div>
                  <div className="flex justify-between font-mono mb-1">
                    <span>{lang === "en" ? "Unique Visitors (GA4)" : "Visiteurs Uniques (GA4)"}</span>
                    <span className="text-[#C88A2E]">{simVisitors.toLocaleString()}</span>
                  </div>
                  <input
                    type="range"
                    min={1000}
                    max={9000}
                    step={200}
                    value={simVisitors}
                    onChange={(e) => setSimVisitors(Number(e.target.value))}
                    className="w-full accent-[#B84A27] cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between font-mono mb-1">
                    <span>{lang === "en" ? "Conversion Rate (Target 1.5–2%)" : "Taux de Conversion (1,5–2 %)"}</span>
                    <span className="text-[#C88A2E]">{simCvr.toFixed(1)}%</span>
                  </div>
                  <input
                    type="range"
                    min={0.5}
                    max={3.0}
                    step={0.1}
                    value={simCvr}
                    onChange={(e) => setSimCvr(Number(e.target.value))}
                    className="w-full accent-[#B84A27] cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between font-mono mb-1">
                    <span>{lang === "en" ? "Average Order Value" : "Panier Moyen"}</span>
                    <span className="text-[#C88A2E]">{displayCurrencyAmount(simAovXOF)}</span>
                  </div>
                  <input
                    type="range"
                    min={65000}
                    max={140000}
                    step={2500}
                    value={simAovXOF}
                    onChange={(e) => setSimAovXOF(Number(e.target.value))}
                    className="w-full accent-[#B84A27] cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between font-mono mb-1">
                    <span>{lang === "en" ? "Monthly Ad Budget" : "Budget Pub Mensuel"}</span>
                    <span className="text-[#C88A2E]">{displayCurrencyAmount(simAdSpendXOF)}</span>
                  </div>
                  <input
                    type="range"
                    min={120000}
                    max={1200000}
                    step={30000}
                    value={simAdSpendXOF}
                    onChange={(e) => setSimAdSpendXOF(Number(e.target.value))}
                    className="w-full accent-[#B84A27] cursor-pointer"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[#F5EFE4]/15">
                <div className="bg-[#F5EFE4]/10 p-3">
                  <p className="font-mono text-[10px] text-[#EAE0CF]/75">
                    {lang === "en" ? "Projected Sales" : "Ventes Projetées"}
                  </p>
                  <p className="font-serif text-2xl font-semibold text-[#C88A2E]">
                    {simSales} / {lang === "en" ? "mo" : "mois"}
                  </p>
                  <p className="text-[10px] text-[#EAE0CF]/75">
                    {simSales >= 100
                      ? lang === "en"
                        ? "Target 100+ reached"
                        : "Objectif 100+ atteint"
                      : lang === "en"
                      ? "Below 100 target"
                      : "Sous l'objectif 100"}
                  </p>
                </div>
                <div className="bg-[#F5EFE4]/10 p-3">
                  <p className="font-mono text-[10px] text-[#EAE0CF]/75">
                    {lang === "en" ? "Monthly Revenue" : "Chiffre d'Affaires"}
                  </p>
                  <p className="font-serif text-xl font-semibold text-[#F5EFE4]">
                    {displayCurrencyAmount(simRevenueXOF)}
                  </p>
                  <p className="text-[10px] text-[#EAE0CF]/75 font-mono">
                    CAC: {displayCurrencyAmount(simCacXOF)} · ROAS: {simRoas}×
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 border border-[#1D1916]/18 bg-[#F5EFE4] p-6 sm:p-7 space-y-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-[#B84A27]" />
                  <h3 className="font-serif text-xl font-semibold">
                    {lang === "en"
                      ? "6-Month Trajectory: 5 → 106 Monthly Orders"
                      : "Trajectoire sur 6 Mois : 5 → 106 Commandes / Mois"}
                  </h3>
                </div>
                <span className="font-mono text-[11px] text-[#4E614B]">
                  GA4 + Systeme.io + Mapiro
                </span>
              </div>

              <div className="space-y-3">
                {SIX_MONTH_ROADMAP.map((row) => {
                  const pct = Math.min(100, Math.round((row.sales / 110) * 100));
                  return (
                    <div key={row.month.en} className="space-y-1">
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="font-semibold text-[#1D1916] w-20">
                          {t(row.month, lang)}
                        </span>
                        <span className="text-[#1D1916]/70">
                          {row.traffic.toLocaleString()} vis · {row.cvr}% CVR ·{" "}
                          {row.emailDb.toLocaleString()} emails
                        </span>
                        <span className="font-semibold text-[#B84A27]">
                          {row.sales} {lang === "en" ? "sales" : "ventes"}
                        </span>
                      </div>
                      <div className="h-2.5 bg-[#EAE0CF] overflow-hidden">
                        <div
                          className="h-full transition-all duration-500"
                          style={{
                            width: `${pct}%`,
                            backgroundColor: row.sales >= 100 ? "#4E614B" : "#B84A27",
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[#1D1916]/12 text-xs text-[#1D1916]/78">
                <div className="bg-[#EAE0CF]/55 p-3 border border-[#1D1916]/10">
                  <strong className="font-mono text-[11px] block text-[#1E3448]">
                    {lang === "en" ? "CAC (Customer Acquisition Cost)" : "CAC (Coût d'Acquisition)"}
                  </strong>
                  <span>
                    {lang === "en"
                      ? "Total Ad Spend ÷ New Customers Paid (kept lean via SEO & Reels)."
                      : "Budget Pub Total ÷ Nouveaux Clients Payants (optimisé via SEO & Reels)."}
                  </span>
                </div>
                <div className="bg-[#EAE0CF]/55 p-3 border border-[#1D1916]/10">
                  <strong className="font-mono text-[11px] block text-[#4E614B]">
                    {lang === "en" ? "ROAS (Return on Ad Spend)" : "ROAS (Retour sur Dépenses Pub)"}
                  </strong>
                  <span>
                    {lang === "en"
                      ? "Revenue Generated ÷ Advertising Spend (Target 10×–20× blended)."
                      : "Revenu Généré ÷ Investissement Pub (Cible 10× à 20× global)."}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
