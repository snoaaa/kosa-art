"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  X,
  CheckCircle2,
  Smartphone,
  CreditCard,
  ShieldCheck,
  MessageCircle,
  Mail,
  Trash2,
} from "lucide-react";
import { Product, formatMoney, t } from "@/data/kosaData";
import { useLocale } from "@/context/LocaleContext";

export interface BagItem {
  product: Product;
  size: string;
  quantity: number;
}

interface ExpressCheckoutDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: BagItem[];
  discountUnlocked: boolean;
  onUnlockDiscount: (email: string) => void;
  onRemoveItem: (productId: string, size: string) => void;
  onClearBag: () => void;
}

type PaymentRail = "wave" | "orange" | "momo" | "card";

export function ExpressCheckoutDrawer({
  isOpen,
  onClose,
  items,
  discountUnlocked,
  onUnlockDiscount,
  onRemoveItem,
  onClearBag,
}: ExpressCheckoutDrawerProps) {
  const { lang, currency } = useLocale();
  const [paymentRail, setPaymentRail] = useState<PaymentRail>("wave");
  const [contactInput, setContactInput] = useState("+225 07 48 19 20 11");
  const [emailInput, setEmailInput] = useState("");
  const [city, setCity] = useState("Abidjan");
  const [confirmedOrderId, setConfirmedOrderId] = useState<string | null>(null);

  if (!isOpen) return null;

  const subtotalXOF = items.reduce((sum, i) => sum + i.product.priceXOF * i.quantity, 0);
  const subtotalUSD = items.reduce((sum, i) => sum + i.product.priceUSD * i.quantity, 0);
  const subtotalEUR = items.reduce((sum, i) => sum + i.product.priceEUR * i.quantity, 0);
  const discountFactor = discountUnlocked ? 0.9 : 1;

  const handleApplyInlineLeadMagnet = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput.trim()) return;
    onUnlockDiscount(emailInput.trim());
  };

  const handleCompleteOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const randomCode = Math.floor(100 + Math.random() * 899);
    setConfirmedOrderId(`KSA-26-${randomCode}`);
    onClearBag();
  };

  const handleResetAndClose = () => {
    setConfirmedOrderId(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1D1916]/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Express Checkout"
    >
      <div className="relative w-full max-w-lg bg-[#F5EFE4] text-[#1D1916] h-full overflow-y-auto border-l border-[#1D1916]/25 flex flex-col">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-[#F5EFE4] border-b border-[#1D1916]/18 px-6 py-4 flex items-center justify-between">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#B84A27]">
              {lang === "en" ? "3-Click Express Checkout" : "Paiement Express en 3 Clics"}
            </p>
            <h2 className="font-serif text-xl font-semibold">
              {confirmedOrderId
                ? lang === "en"
                  ? "Order Confirmed"
                  : "Commande Confirmée"
                : lang === "en"
                ? "Atelier Bag"
                : "Votre Panier"}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            className="p-2 border border-[#1D1916]/20 hover:bg-[#1D1916] hover:text-[#F5EFE4] transition-colors cursor-pointer"
            aria-label="Close drawer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 3-Step Ledger */}
        <div className="grid grid-cols-3 border-b border-[#1D1916]/14 bg-[#EAE0CF]/65 text-[11px] font-mono divide-x divide-[#1D1916]/12">
          <div className="px-3 py-2.5 text-[#4E614B] font-semibold">
            01 · {lang === "en" ? "Piece & Size" : "Pièce & Taille"}
          </div>
          <div
            className={`px-3 py-2.5 ${
              confirmedOrderId ? "text-[#4E614B]" : "text-[#B84A27] font-semibold"
            }`}
          >
            02 · {lang === "en" ? "Mobile Pay" : "Paiement"}
          </div>
          <div
            className={`px-3 py-2.5 ${
              confirmedOrderId ? "text-[#4E614B] font-semibold" : "text-[#1D1916]/45"
            }`}
          >
            03 · {lang === "en" ? "Confirmed" : "Confirmée"}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 p-6 space-y-6">
          {confirmedOrderId ? (
            <div className="space-y-6 animate-fade-up">
              <div className="border border-[#4E614B] bg-[#4E614B]/10 p-5 space-y-2.5">
                <div className="flex items-center gap-2 text-[#2F402D]">
                  <CheckCircle2 className="w-4 h-4 text-[#4E614B]" />
                  <span className="font-mono text-xs uppercase tracking-[0.16em] font-semibold">
                    {lang === "en" ? "Order" : "Commande"} {confirmedOrderId}
                  </span>
                </div>
                <p className="text-sm text-[#1D1916]/85 leading-relaxed">
                  {lang === "en"
                    ? `Confirmed in 3 clicks. Our atelier team is preparing your handwoven garment for dispatch to ${city}.`
                    : `Validée en 3 clics. Notre atelier prépare votre pièce tissée main pour expédition vers ${city}.`}
                </p>
              </div>

              <div className="space-y-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#1D1916]/60">
                  {lang === "en"
                    ? "Automated Client Notifications Sent"
                    : "Notifications Automatiques Envoyées"}
                </p>

                <div className="border border-[#1D1916]/16 bg-[#EAE0CF]/55 p-4 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#2E4D37]">
                      <MessageCircle className="w-3.5 h-3.5" />
                      WhatsApp Business
                    </span>
                    <span className="font-mono text-[10px] text-[#1D1916]/60">
                      {contactInput}
                    </span>
                  </div>
                  <p className="text-xs text-[#1D1916]/82 leading-relaxed">
                    {lang === "en"
                      ? `"Bonjour! Order ${confirmedOrderId} cleared via ${paymentRail.toUpperCase()}. Reply here anytime for measurement notes—reply under 1h."`
                      : `« Bonjour ! Commande ${confirmedOrderId} confirmée via ${paymentRail.toUpperCase()}. Répondez ici à tout moment pour ajuster vos mensurations (< 1h). »`}
                  </p>
                </div>

                <div className="bg-[#1E3448] text-[#F5EFE4] p-4 space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#C88A2E]">
                      <Mail className="w-3.5 h-3.5" />
                      {lang === "en" ? "Mapiro Care Guide Sent" : "Email Mapiro Envoyé"}
                    </span>
                    <span className="font-mono text-[10px] text-[#EAE0CF]/75">
                      {lang === "en" ? "Private VIP List" : "Liste Privée"}
                    </span>
                  </div>
                  <p className="text-xs text-[#EAE0CF]/88 leading-relaxed">
                    {lang === "en"
                      ? "Provenance card, cold-wash indigo guide, and early access to next month's weaving batch."
                      : "Fiche atelier, guide d'entretien de l'indigo à froid et accès prioritaire au prochain lot."}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleResetAndClose}
                className="w-full py-3.5 bg-[#1D1916] text-[#F5EFE4] font-mono text-xs uppercase tracking-[0.14em] hover:bg-[#B84A27] transition-colors cursor-pointer"
              >
                {lang === "en" ? "Return to Collection" : "Retour à la Boutique"}
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-12 text-center space-y-4">
              <p className="font-serif text-xl">
                {lang === "en" ? "Your bag is empty." : "Votre panier est vide."}
              </p>
              <p className="text-sm text-[#1D1916]/65 max-w-xs mx-auto">
                {lang === "en"
                  ? "Select a size on any garment card and click Order to test our 3-click Wave & Mobile Money checkout."
                  : "Choisissez une taille sur n'importe quelle pièce pour tester notre commande en 3 clics."}
              </p>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 bg-[#B84A27] text-[#F5EFE4] font-mono text-xs uppercase tracking-[0.14em] cursor-pointer"
              >
                {lang === "en" ? "Browse Pieces" : "Voir les Pièces"}
              </button>
            </div>
          ) : (
            <>
              <div className="divide-y divide-[#1D1916]/14 border border-[#1D1916]/16 bg-[#EAE0CF]/35">
                {items.map((item) => (
                  <div
                    key={`${item.product.id}-${item.size}`}
                    className="flex gap-3.5 p-3.5"
                  >
                    <div className="relative w-18 h-24 shrink-0 border border-[#1D1916]/15 overflow-hidden">
                      <Image
                        src={item.product.image}
                        alt={t(item.product.name, lang)}
                        fill
                        className="object-cover object-top"
                        sizes="72px"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-serif text-sm font-semibold leading-snug">
                          {t(item.product.name, lang)}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.product.id, item.size)}
                          className="text-[#1D1916]/45 hover:text-[#B84A27] p-1 cursor-pointer"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="font-mono text-[11px] text-[#1D1916]/65 mt-1">
                        {lang === "en" ? "Size" : "Taille"} {item.size} ·{" "}
                        {lang === "en" ? "Qty" : "Qté"} {item.quantity} ·{" "}
                        {item.product.weaveHours}h
                      </p>
                      <p className="font-mono text-sm font-semibold text-[#B84A27] mt-1.5">
                        {formatMoney(item.product, currency, item.quantity)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {!discountUnlocked ? (
                <form
                  onSubmit={handleApplyInlineLeadMagnet}
                  className="border border-[#C88A2E] bg-[#C88A2E]/10 p-4 space-y-2.5"
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] font-semibold">
                    {lang === "en"
                      ? "First Order: Unlock -10% (ATELIER10)"
                      : "Première Commande : Débloquez -10 % (ATELIER10)"}
                  </p>
                  <div className="flex gap-2">
                    <input
                      type="email"
                      required
                      value={emailInput}
                      onChange={(e) => setEmailInput(e.target.value)}
                      placeholder="aminata@atelier.com"
                      className="flex-1 px-3 py-2 bg-[#F5EFE4] border border-[#1D1916]/25 text-xs focus:outline-none focus:border-[#B84A27]"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 bg-[#1D1916] text-[#F5EFE4] font-mono text-xs uppercase hover:bg-[#B84A27] transition-colors cursor-pointer"
                    >
                      -10%
                    </button>
                  </div>
                </form>
              ) : (
                <div className="border border-[#4E614B] bg-[#4E614B]/10 px-4 py-2.5 flex items-center justify-between text-xs font-mono">
                  <span className="text-[#2F402D]">
                    {lang === "en" ? "Pass ATELIER10 applied" : "Code ATELIER10 appliqué"}
                  </span>
                  <span className="font-semibold text-[#4E614B]">-10%</span>
                </div>
              )}

              <form onSubmit={handleCompleteOrder} className="space-y-4">
                <div className="space-y-2">
                  <label className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#1D1916]/75">
                    {lang === "en"
                      ? "Payment Method (Mobile Money or Card)"
                      : "Moyen de Paiement (Mobile Money ou Carte)"}
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { id: "wave" as const, label: "Wave", note: "0% · Instant" },
                      { id: "orange" as const, label: "Orange Money", note: "#144# USSD" },
                      { id: "momo" as const, label: "MTN MoMo", note: "Mobile Pay" },
                      { id: "card" as const, label: "Visa / Mastercard", note: "Systeme.io" },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setPaymentRail(opt.id)}
                        className={`p-3 border text-left transition-colors cursor-pointer ${
                          paymentRail === opt.id
                            ? "border-[#B84A27] bg-[#B84A27]/10"
                            : "border-[#1D1916]/18 bg-[#EAE0CF]/40 hover:border-[#1D1916]/45"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold">{opt.label}</span>
                          {opt.id === "card" ? (
                            <CreditCard className="w-3.5 h-3.5 text-[#1E3448]" />
                          ) : (
                            <Smartphone className="w-3.5 h-3.5 text-[#B84A27]" />
                          )}
                        </div>
                        <p className="text-[10px] font-mono text-[#1D1916]/60 mt-0.5">
                          {opt.note}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-[#1D1916]/80 mb-1">
                      WhatsApp / Mobile
                    </label>
                    <input
                      type="text"
                      required
                      value={contactInput}
                      onChange={(e) => setContactInput(e.target.value)}
                      className="w-full px-3 py-2.5 bg-[#EAE0CF]/50 border border-[#1D1916]/22 text-sm focus:outline-none focus:border-[#B84A27]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#1D1916]/80 mb-1">
                      {lang === "en" ? "Delivery City" : "Ville de Livraison"}
                    </label>
                    <select
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full px-3 py-2.5 bg-[#EAE0CF]/50 border border-[#1D1916]/22 text-sm focus:outline-none focus:border-[#B84A27]"
                    >
                      <option value="Abidjan">Abidjan (24h)</option>
                      <option value="Dakar">Dakar (24–48h)</option>
                      <option value="Cotonou">Cotonou (48h)</option>
                      <option value="Paris">Paris (3–4d DHL)</option>
                      <option value="London">London (3–4d DHL)</option>
                      <option value="New York">New York (4–5d DHL)</option>
                    </select>
                  </div>
                </div>

                <div className="border-t border-[#1D1916]/18 pt-4 space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#1D1916]/70">
                    <span>{lang === "en" ? "Subtotal" : "Sous-total"}</span>
                    <span className="font-mono">
                      {formatMoney(
                        { priceXOF: subtotalXOF, priceUSD: subtotalUSD, priceEUR: subtotalEUR },
                        currency,
                        1
                      )}
                    </span>
                  </div>
                  {discountUnlocked && (
                    <div className="flex justify-between text-[#4E614B]">
                      <span>ATELIER10</span>
                      <span className="font-mono">-10%</span>
                    </div>
                  )}
                  <div className="flex justify-between font-semibold text-base pt-1">
                    <span>Total</span>
                    <span className="font-mono text-[#B84A27]">
                      {formatMoney(
                        { priceXOF: subtotalXOF, priceUSD: subtotalUSD, priceEUR: subtotalEUR },
                        currency,
                        discountFactor
                      )}
                    </span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-5 bg-[#B84A27] text-[#F5EFE4] font-mono text-xs uppercase tracking-[0.14em] font-semibold hover:bg-[#1D1916] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>
                    {lang === "en"
                      ? "Confirm Order (Click 3 of 3)"
                      : "Valider la Commande (Clic 3/3)"}
                  </span>
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
