"use client";

import React from "react";
import Link from "next/link";
import { KosaLogo } from "./KosaLogo";
import { WovenBorder } from "./WovenBorder";
import { useLocale } from "@/context/LocaleContext";

export function SiteFooter() {
  const { lang } = useLocale();

  return (
    <footer className="bg-[#1D1916] text-[#F5EFE4] mt-20">
      <WovenBorder />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-5 space-y-4">
          <KosaLogo variant="full" theme="dark" />
          <p className="text-sm text-[#EAE0CF]/80 leading-relaxed max-w-md">
            {lang === "en"
              ? "Kosa-Art weaves organic cotton, fermented indigo, and hand-painted mineral clay traditions into small-batch garments across Korhogo, Djenné, Saint-Louis, and Cotonou."
              : "Kosa-Art unit le coton biologique pluvial, l'indigo fermenté et l'argile peinte à la main dans des séries limitées entre Korhogo, Djenné, Saint-Louis et Cotonou."}
          </p>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#C88A2E]">
            {lang === "en"
              ? "Photography: Real Documentary & Atelier Archives (CC / Wikimedia & Openverse)"
              : "Photographies : Archives Documentaires & Ateliers Réels (CC / Wikimedia & Openverse)"}
          </p>
        </div>

        <div className="md:col-span-3 space-y-3 text-sm">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#EAE0CF]/60">
            {lang === "en" ? "Atelier House" : "Maison Kosa-Art"}
          </p>
          <ul className="space-y-2 text-[#EAE0CF]/85">
            <li>
              <Link href="/#collection" className="hover:text-[#C88A2E] transition-colors">
                {lang === "en" ? "Organic Cotton Dresses" : "Robes en Coton Bio"}
              </Link>
            </li>
            <li>
              <Link href="/#materials" className="hover:text-[#C88A2E] transition-colors">
                {lang === "en" ? "Textile & Dye Archive" : "Archive Textiles & Teintures"}
              </Link>
            </li>
            <li>
              <Link href="/#artisans" className="hover:text-[#C88A2E] transition-colors">
                {lang === "en" ? "Workshop Documentary" : "Coulisses des Ateliers"}
              </Link>
            </li>
            <li>
              <Link href="/#palette" className="hover:text-[#C88A2E] transition-colors">
                {lang === "en" ? "Logo & Pigment Codes" : "Logo & Codes Couleurs"}
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4 space-y-3 text-sm">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#EAE0CF]/60">
            {lang === "en" ? "Practical Case Study" : "Dossier Étude de Cas"}
          </p>
          <p className="text-[#EAE0CF]/80 leading-relaxed">
            {lang === "en"
              ? "Inspect the 6-month roadmap (5 to 100+ sales/mo), Digital SWOT, Buyer Persona Aminata Diallo, Facebook Ad Copy, LinkedIn & WhatsApp Automation, and KPI Simulator."
              : "Consultez le plan à 6 mois (5 à 100+ ventes/mois), le SWOT digital, le Persona Aminata Diallo, les publicités Facebook, l'automatisation LinkedIn & WhatsApp et le simulateur KPI."}
          </p>
          <Link
            href="/dossier"
            className="inline-block mt-2 px-5 py-3 bg-[#B84A27] text-[#F5EFE4] font-mono text-xs uppercase tracking-[0.14em] hover:bg-[#C88A2E] hover:text-[#1D1916] transition-colors"
          >
            {lang === "en" ? "Open Strategy Dossier →" : "Ouvrir l'Étude de Cas →"}
          </Link>
        </div>
      </div>

      <div className="border-t border-[#F5EFE4]/12 py-5 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#EAE0CF]/60">
        <span>Kosa-Art · Handcrafted E-Commerce Launch</span>
        <span className="font-mono">
          {lang === "en"
            ? "Currencies: FCFA · USD · EUR | Wave · Orange Money · MTN MoMo · Card"
            : "Devises : FCFA · USD · EUR | Wave · Orange Money · MTN MoMo · Carte"}
        </span>
      </div>
    </footer>
  );
}
