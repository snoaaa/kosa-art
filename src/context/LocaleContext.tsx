"use client";

import React, { createContext, useContext, useState } from "react";

export type Lang = "en" | "fr";
export type CurrencyCode = "XOF" | "USD" | "EUR";
export const CURRENCY_ORDER: CurrencyCode[] = ["XOF", "USD", "EUR"];

interface LocaleContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  currency: CurrencyCode;
  setCurrency: (c: CurrencyCode) => void;
}

const LocaleContext = createContext<LocaleContextValue>({
  lang: "en",
  setLang: () => {},
  currency: "XOF",
  setCurrency: () => {},
});

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  const [currency, setCurrency] = useState<CurrencyCode>("XOF");

  return (
    <LocaleContext.Provider value={{ lang, setLang, currency, setCurrency }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  return useContext(LocaleContext);
}
