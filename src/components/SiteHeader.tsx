"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag, MessageCircle } from "lucide-react";
import { KosaLogo } from "./KosaLogo";
import { CURRENCY_ORDER, useLocale } from "@/context/LocaleContext";

interface SiteHeaderProps {
  bagCount?: number;
  onOpenBag?: () => void;
  onOpenConcierge?: () => void;
}

export function SiteHeader({
  bagCount = 0,
  onOpenBag,
  onOpenConcierge,
}: SiteHeaderProps) {
  const pathname = usePathname();
  const isDossier = pathname?.startsWith("/dossier");
  const { lang, setLang, currency, setCurrency } = useLocale();

  return (
    <header className="sticky top-0 z-40 border-b border-[#1D1916]/18 bg-[#F5EFE4]/95 backdrop-blur-md">
      {/* Crisp editorial top ledger */}
      <div className="bg-[#1D1916] text-[#EAE0CF] text-[11px] py-2 px-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 font-mono tracking-[0.12em] uppercase">
        <span>
          {lang === "en"
            ? "Hand-Woven Small Batches · Korhogo · Djenné · Saint-Louis"
            : "Séries Limitées Tissées Main · Korhogo · Djenné · Saint-Louis"}
        </span>
        <span className="hidden sm:inline text-[#C88A2E]">|</span>
        <span>
          {lang === "en" ? "-10% First Order:" : "-10 % 1ère Commande :"}{" "}
          <strong className="text-[#F5EFE4]">ATELIER10</strong>
        </span>
        <span className="hidden md:inline text-[#C88A2E]">|</span>
        <span className="hidden md:inline">
          {lang === "en"
            ? "WhatsApp & IG Concierge < 1h"
            : "Service Client WhatsApp & IG < 1h"}
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B84A27]"
        >
          <KosaLogo variant="full" theme="light" />
        </Link>

        <nav className="hidden lg:flex items-center gap-7 text-[13px] font-medium tracking-wide text-[#1D1916]/85">
          <Link href="/#collection" className="hover:text-[#B84A27] transition-colors">
            {lang === "en" ? "Collection" : "Collection"}
          </Link>
          <Link href="/#materials" className="hover:text-[#B84A27] transition-colors">
            {lang === "en" ? "Textiles" : "Matières"}
          </Link>
          <Link href="/#artisans" className="hover:text-[#B84A27] transition-colors">
            {lang === "en" ? "Workshops" : "Ateliers"}
          </Link>
          <Link href="/#palette" className="hover:text-[#B84A27] transition-colors">
            {lang === "en" ? "Identity" : "Identité"}
          </Link>
          <Link
            href="/dossier"
            className={`px-3.5 py-1.5 border text-xs font-mono uppercase tracking-[0.14em] transition-colors ${
              isDossier
                ? "bg-[#1E3448] text-[#F5EFE4] border-[#1E3448]"
                : "bg-[#EAE0CF]/70 text-[#1D1916] border-[#1D1916]/25 hover:border-[#B84A27] hover:text-[#B84A27]"
            }`}
          >
            {lang === "en" ? "Case Study Dossier" : "Étude de Cas"}
          </Link>
        </nav>

        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Language Switcher EN | FR */}
          <div
            className="flex items-center border border-[#1D1916]/22 bg-[#EAE0CF]/60 font-mono text-[11px]"
            aria-label="Language switcher"
          >
            {(["en", "fr"] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                className={`px-2.5 py-1.5 uppercase transition-colors cursor-pointer ${
                  lang === code
                    ? "bg-[#1D1916] text-[#F5EFE4] font-semibold"
                    : "text-[#1D1916]/75 hover:text-[#1D1916]"
                }`}
              >
                {code}
              </button>
            ))}
          </div>

          {/* Currency Switcher strictly FCFA -> USD -> EUR */}
          <div
            className="hidden sm:flex items-center border border-[#1D1916]/22 bg-[#EAE0CF]/60 font-mono text-[11px]"
            aria-label="Currency selector"
          >
            {CURRENCY_ORDER.map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setCurrency(code)}
                className={`px-2.5 py-1.5 transition-colors cursor-pointer ${
                  currency === code
                    ? "bg-[#B84A27] text-[#F5EFE4] font-semibold"
                    : "text-[#1D1916]/75 hover:text-[#1D1916]"
                }`}
              >
                {code === "XOF" ? "FCFA" : code}
              </button>
            ))}
          </div>

          {!isDossier ? (
            <Link
              href="/dossier"
              className="lg:hidden px-3 py-1.5 border border-[#1D1916]/25 bg-[#EAE0CF] text-[11px] font-mono uppercase tracking-wider text-[#1D1916]"
            >
              {lang === "en" ? "Dossier" : "Cas"}
            </Link>
          ) : (
            <Link
              href="/"
              className="px-3 py-1.5 bg-[#B84A27] text-[11px] font-mono uppercase tracking-wider text-[#F5EFE4]"
            >
              {lang === "en" ? "Store" : "Boutique"}
            </Link>
          )}

          {onOpenConcierge && (
            <button
              type="button"
              onClick={onOpenConcierge}
              className="hidden xl:inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#4E614B]/45 bg-[#4E614B]/10 text-[#2E3D2B] text-xs font-medium hover:bg-[#4E614B] hover:text-[#F5EFE4] transition-colors cursor-pointer"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp &lt;1h</span>
            </button>
          )}

          {onOpenBag && (
            <button
              type="button"
              onClick={onOpenBag}
              className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#1D1916] text-[#F5EFE4] text-xs font-mono uppercase tracking-wider hover:bg-[#B84A27] transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">
                {lang === "en" ? "Bag" : "Panier"}
              </span>
              <span className="px-1.5 py-0.5 bg-[#C88A2E] text-[#1D1916] font-semibold">
                {bagCount}
              </span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
