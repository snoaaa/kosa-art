"use client";

import React, { useState } from "react";
import { X, MessageCircle, Send, Clock } from "lucide-react";
import { WHATSAPP_SCENARIOS, t } from "@/data/kosaData";
import { useLocale } from "@/context/LocaleContext";

interface WhatsAppConciergeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUnlockDiscount: (email: string) => void;
}

export function WhatsAppConciergeModal({
  isOpen,
  onClose,
  onUnlockDiscount,
}: WhatsAppConciergeModalProps) {
  const { lang } = useLocale();
  const [activeIndex, setActiveIndex] = useState(0);
  const [customMsg, setCustomMsg] = useState("");
  const [sentCustom, setSentCustom] = useState<string | null>(null);

  if (!isOpen) return null;

  const scenario = WHATSAPP_SCENARIOS[activeIndex];

  const handleSendCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customMsg.trim()) return;
    setSentCustom(customMsg.trim());
    setCustomMsg("");
    onUnlockDiscount("whatsapp-concierge@kosa-art.com");
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-[#1D1916]/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="WhatsApp Business Concierge"
    >
      <div className="w-full max-w-md bg-[#F5EFE4] border border-[#1D1916]/25 shadow-2xl animate-fade-up">
        <div className="bg-[#1E3448] text-[#F5EFE4] px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-[#4E614B] flex items-center justify-center text-[#F5EFE4]">
              <MessageCircle className="w-4 h-4" />
            </div>
            <div>
              <p className="text-sm font-semibold leading-tight">
                Kosa-Art WhatsApp Business
              </p>
              <p className="text-[11px] font-mono text-[#EAE0CF]/80 inline-flex items-center gap-1 mt-0.5">
                <Clock className="w-3 h-3 text-[#C88A2E]" />
                <span>
                  {lang === "en"
                    ? "Tailor response under 1h"
                    : "Réponse atelier en moins d'1 h"}
                </span>
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 hover:bg-[#F5EFE4]/15 transition-colors cursor-pointer"
            aria-label="Close WhatsApp concierge"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-4 py-2.5 bg-[#EAE0CF] border-b border-[#1D1916]/14 flex gap-1.5 overflow-x-auto">
          {WHATSAPP_SCENARIOS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setActiveIndex(idx);
                setSentCustom(null);
              }}
              className={`shrink-0 px-2.5 py-1 text-[11px] font-mono transition-colors cursor-pointer ${
                activeIndex === idx
                  ? "bg-[#1D1916] text-[#F5EFE4]"
                  : "bg-[#F5EFE4] text-[#1D1916]/80 border border-[#1D1916]/18 hover:border-[#B84A27]"
              }`}
            >
              {t(item.label, lang)}
            </button>
          ))}
        </div>

        <div className="p-4 space-y-3 max-h-80 overflow-y-auto bg-[#EAE0CF]/35">
          <div className="ml-auto max-w-[85%] bg-[#1D1916] text-[#F5EFE4] px-3.5 py-2.5 text-xs leading-relaxed">
            {t(scenario.customerTrigger, lang)}
          </div>

          <div className="mr-auto max-w-[92%] bg-[#F5EFE4] border border-[#1D1916]/18 px-3.5 py-3 text-xs leading-relaxed whitespace-pre-line">
            <span className="inline-block font-mono text-[10px] uppercase tracking-[0.14em] text-[#4E614B] mb-1">
              {t(scenario.slaBadge, lang)}
            </span>
            <p className="text-[#1D1916]/90">{t(scenario.automatedReply, lang)}</p>
          </div>

          {sentCustom && (
            <>
              <div className="ml-auto max-w-[85%] bg-[#1D1916] text-[#F5EFE4] px-3.5 py-2.5 text-xs leading-relaxed">
                {sentCustom}
              </div>
              <div className="mr-auto max-w-[90%] bg-[#F5EFE4] border border-[#4E614B]/45 px-3.5 py-2.5 text-xs leading-relaxed">
                <span className="font-mono text-[10px] text-[#4E614B] block mb-1">
                  {lang === "en"
                    ? "Auto-routed to Tailor Desk · SLA < 1h"
                    : "Transmis à l'atelier · Délai < 1 h"}
                </span>
                {lang === "en"
                  ? "Message received. Our tailor is checking stock now and unlocked ATELIER10 (-10%) in your bag."
                  : "Message reçu. Notre atelier vérifie le stock et a activé ATELIER10 (-10 %) dans votre panier."}
              </div>
            </>
          )}
        </div>

        <form
          onSubmit={handleSendCustom}
          className="p-3 bg-[#F5EFE4] border-t border-[#1D1916]/15 flex items-center gap-2"
        >
          <input
            type="text"
            value={customMsg}
            onChange={(e) => setCustomMsg(e.target.value)}
            placeholder={
              lang === "en"
                ? "Ask about sizing or Wave / Orange Money..."
                : "Question sur la taille ou Wave / Orange Money..."
            }
            className="flex-1 px-3.5 py-2 bg-[#EAE0CF]/65 border border-[#1D1916]/20 text-xs focus:outline-none focus:border-[#B84A27]"
          />
          <button
            type="submit"
            className="p-2.5 bg-[#4E614B] text-[#F5EFE4] hover:bg-[#1E3448] transition-colors cursor-pointer"
            aria-label="Send message"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
}
