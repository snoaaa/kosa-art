import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { LocaleProvider } from "@/context/LocaleContext";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-plex-mono",
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kosa-Art | Handcrafted Organic Cotton Clothing & Digital Case Study",
  description:
    "Kosa-Art crafts small-batch organic cotton dresses, handwoven Faso Dan Fani sets, and fermented indigo garments by local West African artisans. Order in 3 clicks via Wave, Orange Money, or card.",
  keywords: [
    "handcrafted dress made of organic cotton",
    "robe artisanale en coton biologique",
    "Kosa-Art",
    "Faso Dan Fani",
    "Bogolanfini",
    "West African slow fashion",
  ],
  openGraph: {
    title: "Kosa-Art · Handwoven Atelier",
    description:
      "Small-batch handcrafted organic cotton clothing by local artisans. Live 3-click storefront & full digital marketing case study.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${jakarta.variable} ${plexMono.variable}`}
    >
      <body className="min-h-screen cotton-grain font-sans antialiased selection:bg-[#B84A27] selection:text-[#F5EFE4]">
        <LocaleProvider>{children}</LocaleProvider>
      </body>
    </html>
  );
}
