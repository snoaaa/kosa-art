import React from "react";
import type { Metadata } from "next";
import { CaseStudyDossier } from "@/components/CaseStudyDossier";

export const metadata: Metadata = {
  title: "Case Study Dossier | Kosa-Art 6-Month E-Commerce Growth Plan",
  description:
    "Full digital marketing case study for Kosa-Art: Digital SWOT, SEO/SMO/SEA action plan, 3-click CRO funnel, Buyer Persona Aminata Diallo, Brand Logo & Color Codes, Facebook Ads, LinkedIn & WhatsApp Automation, and GA4 KPI Simulator.",
};

export default function DossierPage() {
  return <CaseStudyDossier />;
}
