import { CurrencyCode, Lang } from "@/context/LocaleContext";

export interface BiText {
  en: string;
  fr: string;
}

export interface BrandColor {
  name: BiText;
  pigmentOrigin: BiText;
  hex: string;
  rgb: string;
  cmyk: string;
  role: BiText;
}

export interface Product {
  id: string;
  slug: string;
  name: BiText;
  seoSubtitle: BiText;
  category: "Dresses" | "Sets" | "Tunics";
  priceXOF: number;
  priceUSD: number;
  priceEUR: number;
  image: string;
  imageAlt: BiText;
  artisan: string;
  origin: string;
  weaveHours: number;
  batchLeft: number;
  fabricNote: BiText;
  sizes: string[];
  paletteHexes: string[];
}

export { CURRENCY_ORDER } from "@/context/LocaleContext";

export function formatMoney(
  item: { priceXOF: number; priceUSD: number; priceEUR: number },
  currency: CurrencyCode,
  multiplier = 1
): string {
  if (currency === "XOF") {
    const val = Math.round((item.priceXOF * multiplier) / 500) * 500;
    return `${val.toLocaleString("fr-FR")} FCFA`;
  }
  if (currency === "USD") {
    const val = Math.round(item.priceUSD * multiplier);
    return `$${val}`;
  }
  const val = Math.round(item.priceEUR * multiplier);
  return `€${val}`;
}

export const t = (bi: BiText, lang: Lang) => bi[lang];

export const BRAND_COLORS: BrandColor[] = [
  {
    name: { en: "Unbleached Cotton", fr: "Coton Écru Naturel" },
    pigmentOrigin: {
      en: "Raw rain-fed savanna cotton bolls",
      fr: "Fibre brute de coton pluvial de savane",
    },
    hex: "#F5EFE4",
    rgb: "245, 239, 228",
    cmyk: "0, 2, 7, 4",
    role: {
      en: "Primary editorial ground & breathable canvas",
      fr: "Fond principal éditorial et surface lumineuse",
    },
  },
  {
    name: { en: "Calabash Sand", fr: "Sable Calebasse" },
    pigmentOrigin: {
      en: "Sun-dried gourd & unwashed loom linen",
      fr: "Calebasse séchée au soleil et toile brute",
    },
    hex: "#EAE0CF",
    rgb: "234, 224, 207",
    cmyk: "0, 4, 12, 8",
    role: {
      en: "Lookbook panels, garment cards & tonal contrast",
      fr: "Panneaux lookbook, fiches produits et contraste doux",
    },
  },
  {
    name: { en: "Baobab Bark", fr: "Écorce de Baobab" },
    pigmentOrigin: {
      en: "Fermented iron-tannin mudcloth ink",
      fr: "Encre ferrugineuse du bogolan traditionnel",
    },
    hex: "#1D1916",
    rgb: "29, 25, 22",
    cmyk: "0, 14, 24, 89",
    role: {
      en: "Primary typography, crisp borders & dark grounds",
      fr: "Typographie principale, filets architecturaux",
    },
  },
  {
    name: { en: "Laterite Clay", fr: "Terre de Latérite" },
    pigmentOrigin: {
      en: "Kiln-baked West African red earth",
      fr: "Argile rouge cuite d'Afrique de l'Ouest",
    },
    hex: "#B84A27",
    rgb: "184, 74, 39",
    cmyk: "0, 60, 79, 28",
    role: {
      en: "Primary CTAs, shuttle mark core & price accents",
      fr: "Appels à l'action, sceau navette et accents",
    },
  },
  {
    name: { en: "Fermented Indigo", fr: "Indigo Fermenté" },
    pigmentOrigin: {
      en: "14-day Lonchocarpus leaf dye vat",
      fr: "Cuve végétale de feuilles d'indigo (14 jours)",
    },
    hex: "#1E3448",
    rgb: "30, 52, 72",
    cmyk: "58, 28, 0, 72",
    role: {
      en: "Atelier newsletter band, trust blocks & badges",
      fr: "Bandeau newsletter, blocs de confiance et sceaux",
    },
  },
  {
    name: { en: "Shea Ochre", fr: "Ocre Karité" },
    pigmentOrigin: {
      en: "Wild turmeric root & tree-bark dye bath",
      fr: "Racine de curcuma sauvage et écorce tinctoriale",
    },
    hex: "#C88A2E",
    rgb: "200, 138, 46",
    cmyk: "0, 31, 77, 22",
    role: {
      en: "Woven trim highlights & batch scarcity cues",
      fr: "Détails tissés et repères de série limitée",
    },
  },
  {
    name: { en: "Savanna Sage", fr: "Sauge de Savane" },
    pigmentOrigin: {
      en: "Dried palm leaf & mineral mordant",
      fr: "Feuille de palmier séchée et mordant minéral",
    },
    hex: "#4E614B",
    rgb: "78, 97, 75",
    cmyk: "20, 0, 23, 62",
    role: {
      en: "Organic certification & WhatsApp care indicators",
      fr: "Indicateurs coton biologique et suivi WhatsApp",
    },
  },
];

export const PRODUCTS: Product[] = [
  {
    id: "kosa-01",
    slug: "handcrafted-dress-made-of-organic-cotton",
    name: {
      en: "Handcrafted Dress Made of Organic Cotton",
      fr: "Robe Artisanale en Coton Biologique",
    },
    seoSubtitle: {
      en: "Shea Ochre Botanical Motif · Hand-Dyed Cotton",
      fr: "Motif Botanique Ocre Karité · Coton Teint à la Main",
    },
    category: "Dresses",
    priceXOF: 85000,
    priceUSD: 140,
    priceEUR: 130,
    image: "/images/hero-ochre-dress.jpg",
    imageAlt: {
      en: "Model wearing handcrafted dress made of organic cotton in ochre motif before indigo cloth backdrop",
      fr: "Modèle portant la robe artisanale en coton biologique motif ocre devant une toile indigo",
    },
    artisan: "Atelier Kosa · Cotonou & Korhogo",
    origin: "Cotonou / Korhogo",
    weaveHours: 18,
    batchLeft: 6,
    fabricNote: {
      en: "Long-sleeve flared organic cotton shirt-dress dyed in warm shea-ochre and dark indigo botanical resists.",
      fr: "Robe chemise évasée à manches longues en coton biologique teint à l'ocre karité et réserve indigo.",
    },
    sizes: ["XS", "S", "M", "L", "XL"],
    paletteHexes: ["#C88A2E", "#1E3448", "#1D1916"],
  },
  {
    id: "kosa-02",
    slug: "massa-strip-woven-indigo-dress",
    name: {
      en: "Massa Strip-Woven Cotton & Indigo Dress",
      fr: "Robe Massa Tissée Bande par Bande & Indigo",
    },
    seoSubtitle: {
      en: "Narrow-Strip Pedal Loom · Braided Waist Sash",
      fr: "Métier Traditionnel à Pédales · Ceinture Tressée",
    },
    category: "Dresses",
    priceXOF: 98000,
    priceUSD: 162,
    priceEUR: 150,
    image: "/images/dress-massa-woven.jpg",
    imageAlt: {
      en: "Handcrafted Massa woven strip cotton and indigo dress with textured coral motifs and braided belt",
      fr: "Robe artisanale Massa en bandes de coton tissé main et indigo avec ceinture tressée",
    },
    artisan: "Coopérative Tissage Savane",
    origin: "Nord Cameroun / Mali",
    weaveHours: 24,
    batchLeft: 4,
    fabricNote: {
      en: "Hand-loomed heavy cotton strips pieced asymmetrically with natural fermented indigo and coral tufted weave.",
      fr: "Bandes de coton épais tissées à la main, assemblées en asymétrie avec indigo fermenté et motifs corail.",
    },
    sizes: ["S", "M", "L", "XL"],
    paletteHexes: ["#1E3448", "#EAE0CF", "#B84A27"],
  },
  {
    id: "kosa-03",
    slug: "laterite-earth-tailored-cotton-set",
    name: {
      en: "Laterite Earth & Teal Hand-Printed Set",
      fr: "Ensemble Tailleur Terre de Latérite & Turquoise",
    },
    seoSubtitle: {
      en: "Relaxed Resort Shirt & Wide-Leg Cotton Trousers",
      fr: "Chemise Structurée & Pantalon Large en Coton",
    },
    category: "Sets",
    priceXOF: 105000,
    priceUSD: 175,
    priceEUR: 160,
    image: "/images/set-laterite-earth.jpg",
    imageAlt: {
      en: "Two-piece earthy brown and turquoise hand-printed organic cotton shirt and wide trouser set",
      fr: "Ensemble deux pièces en coton biologique imprimé main brun latérite et turquoise",
    },
    artisan: "Atelier Abidjan & Cotonou",
    origin: "Abidjan / Cotonou",
    weaveHours: 20,
    batchLeft: 5,
    fabricNote: {
      en: "Breathable midweight cotton set printed in roasted earth brown and mineral teal motifs with horn buttons.",
      fr: "Ensemble deux pièces en coton respirant imprimé brun terre et turquoise minéral, boutons en corne.",
    },
    sizes: ["XS", "S", "M", "L", "XL"],
    paletteHexes: ["#8C5230", "#1E3448", "#F5EFE4"],
  },
  {
    id: "kosa-04",
    slug: "indigo-clay-pleated-short-co-ord",
    name: {
      en: "Indigo & Terracotta Tailored Co-Ord",
      fr: "Ensemble Indigo & Terre Cuite Coupe Courte",
    },
    seoSubtitle: {
      en: "Warm-Climate Organic Cotton · Ruffled Hem",
      fr: "Coton Biologique Léger · Finition Volantée",
    },
    category: "Sets",
    priceXOF: 78000,
    priceUSD: 130,
    priceEUR: 120,
    image: "/images/set-cobalt-clay.jpg",
    imageAlt: {
      en: "Two-piece cobalt blue and terracotta geometric patterned cotton set",
      fr: "Ensemble deux pièces bleu indigo et terre cuite à motifs géométriques",
    },
    artisan: "Mariam Koné & Atelier Korhogo",
    origin: "Korhogo, Côte d'Ivoire",
    weaveHours: 16,
    batchLeft: 7,
    fabricNote: {
      en: "Crisp hand-finished cotton poplin featuring swirling cobalt blue and burnt laterite geometric motifs.",
      fr: "Popeline de coton finie à la main aux motifs géométriques bleu indigo et terre cuite brûlée.",
    },
    sizes: ["XS", "S", "M", "L"],
    paletteHexes: ["#1E3448", "#B84A27", "#EAE0CF"],
  },
  {
    id: "kosa-05",
    slug: "dakar-hand-applique-cotton-dress",
    name: {
      en: "Dakar Hand-Appliqué Organic Cotton Dress",
      fr: "Robe Dakar à Empiècements Cousus Main",
    },
    seoSubtitle: {
      en: "Crinkled Gauze Cotton · Hand-Stitched Panels",
      fr: "Gaze de Coton Froissée · Patchwork Artisanal",
    },
    category: "Dresses",
    priceXOF: 112000,
    priceUSD: 185,
    priceEUR: 170,
    image: "/images/dress-dakar-applique.jpg",
    imageAlt: {
      en: "Runway look featuring sheer crinkled natural cotton dress with hand-woven geometric appliqué",
      fr: "Robe en gaze de coton naturel avec empiècements géométriques tissés à la main",
    },
    artisan: "Atelier Saint-Louis & Dakar",
    origin: "Saint-Louis, Sénégal",
    weaveHours: 26,
    batchLeft: 3,
    fabricNote: {
      en: "Airy raw cotton gauze layered with hand-stitched geometric strips, bishop sleeves, and scalloped lace hem.",
      fr: "Gaze de coton aérienne ornée de triangles géométriques brodés main et manches bouffantes.",
    },
    sizes: ["XS", "S", "M", "L"],
    paletteHexes: ["#F5EFE4", "#C88A2E", "#1D1916"],
  },
  {
    id: "kosa-06",
    slug: "indigo-embroidered-atelier-tunic",
    name: {
      en: "Indigo Hand-Embroidered Organic Tunic",
      fr: "Tunique Indigo Brodée Main en Coton",
    },
    seoSubtitle: {
      en: "Unisex Architectural Cut · Contrast Placket",
      fr: "Coupe Architecturale Mixte · Plastron Brodé",
    },
    category: "Tunics",
    priceXOF: 72000,
    priceUSD: 120,
    priceEUR: 110,
    image: "/images/tunic-indigo-embroidered.jpg",
    imageAlt: {
      en: "Deep blue cotton tunic with crisp ivory hand-embroidered geometric chest placket and pocket",
      fr: "Tunique en coton bleu profond avec plastron géométrique brodé à la main",
    },
    artisan: "Maître Moussa & Atelier Dakar",
    origin: "Dakar / Lagos",
    weaveHours: 14,
    batchLeft: 8,
    fabricNote: {
      en: "Structured heavyweight cotton poplin with ivory geometric embroidery down the placket and breast pocket.",
      fr: "Popeline de coton structurée rehaussée d'une broderie géométrique ivoire sur le plastron.",
    },
    sizes: ["S", "M", "L", "XL"],
    paletteHexes: ["#1E3448", "#F5EFE4", "#C88A2E"],
  },
];

export const TEXTILE_GALLERY = [
  {
    image: "/images/textile-faso-strips.jpg",
    title: { en: "Faso Dan Fani Strips", fr: "Bandes Faso Dan Fani" },
    origin: "Bobo-Dioulasso, Burkina Faso",
    note: {
      en: "Hand-spun warp stripes in iron red, turmeric ochre, and natural indigo.",
      fr: "Rayures de chaîne filées main rouge latérite, curcuma et indigo.",
    },
  },
  {
    image: "/images/textile-bogolan-bamana.jpg",
    title: { en: "Bamana Bogolanfini", fr: "Bogolanfini Bamana" },
    origin: "Ségou & Djenné, Mali",
    note: {
      en: "Fermented river mud painted over tannin-soaked organic cotton.",
      fr: "Boue de fleuve fermentée peinte sur coton teint aux feuilles de n'galama.",
    },
  },
  {
    image: "/images/textile-baoule-indigo.jpg",
    title: { en: "Baoulé Loom Weave", fr: "Tissage Pagne Baoulé" },
    origin: "Bouaké, Côte d'Ivoire",
    note: {
      en: "Supplementary weft geometric diamond motifs woven on narrow wood looms.",
      fr: "Motifs géométriques en trame supplémentaire sur métier étroit.",
    },
  },
  {
    image: "/images/textile-faso-rolls.jpg",
    title: { en: "Unbleached Loom Bolts", fr: "Rouleaux de Coton Brut" },
    origin: "Ouagadougou & Korhogo",
    note: {
      en: "Heavyweight organic cotton bolts resting before bespoke pattern cutting.",
      fr: "Rouleaux de coton épais prêts pour la coupe sur mesure en petite série.",
    },
  },
];

export const WORKSHOP_DOCUMENTARY = [
  {
    image: "/images/craft-stlouis-tailor.jpg",
    tag: { en: "01 · Tailoring Bench", fr: "01 · Atelier de Coupe" },
    title: {
      en: "Master tailoring in Saint-Louis",
      fr: "Maîtrise de coupe à Saint-Louis",
    },
    caption: {
      en: "French seams and reinforced pockets cut by hand in small numbered batches.",
      fr: "Coutures anglaises et finitions soignées assemblées en petites séries numérotées.",
    },
  },
  {
    image: "/images/craft-bogolan-painter.jpg",
    tag: { en: "02 · Mineral Clay Dye", fr: "02 · Teinture Argile" },
    title: {
      en: "Hand-painted mudcloth in Djenné",
      fr: "Peinture sur bogolan à Djenné",
    },
    caption: {
      en: "Iron-rich river clay applied stroke by stroke over bark-dyed organic cotton.",
      fr: "Argile ferrugineuse appliquée au pinceau sur coton baigné d'écorce.",
    },
  },
  {
    image: "/images/craft-wooden-loom.jpg",
    tag: { en: "03 · Narrow-Strip Loom", fr: "03 · Métier à Pédales" },
    title: {
      en: "Indigo & raw cotton warp tension",
      fr: "Chaîne en coton brut et indigo",
    },
    caption: {
      en: "Eighteen hours of rhythmic shuttle work for a single dress length.",
      fr: "Dix-huit heures de navette et de tissage pour la coupe d'une seule robe.",
    },
  },
  {
    image: "/images/atelier-fitting.jpg",
    tag: { en: "04 · Studio Fitting", fr: "04 · Contrôle & Coupe" },
    title: {
      en: "Direct fit check before dispatch",
      fr: "Vérification coupe avant expédition",
    },
    caption: {
      en: "Every piece is steamed, measured, and matched to your WhatsApp size request.",
      fr: "Chaque vêtement est mesuré et vérifié selon vos mensurations WhatsApp.",
    },
  },
];

export const SWOT_MATRIX = {
  strengths: [
    {
      en: "Unique small-batch pieces (18–24 hrs of handloom craft per garment) impossible to replicate in fast fashion.",
      fr: "Pièces uniques en petite série (18 à 24 h de tissage artisanal) impossibles à industrialiser.",
    },
    {
      en: "Authentic, documented artisan storytelling (real weavers, clay painters, and regional dye traditions).",
      fr: "Storytelling authentique et documenté (vrais tisserands, teinturiers et ateliers locaux).",
    },
    {
      en: "Superior raw material quality: breathable rain-fed organic cotton and botanical mineral dyes.",
      fr: "Qualité supérieure : coton biologique pluvial respirant et teintures minérales ou végétales.",
    },
  ],
  weaknesses: [
    {
      en: "Slow, poorly optimized legacy website causing mobile bounce rates and silent checkout drop-offs.",
      fr: "Site lent et mal optimisé provoquant des abandons sur mobile avant le paiement.",
    },
    {
      en: "Limited paid advertising budget — cannot outbid mass-market retailers on broad keywords.",
      fr: "Budget publicitaire limité — impossible de surenchérir sur les requêtes génériques.",
    },
    {
      en: "Low brand awareness beyond close Instagram followers (currently stuck at 5 sales/month via DM).",
      fr: "Faible notoriété hors Instagram (plafond actuel de 5 ventes par mois en message privé).",
    },
  ],
  opportunities: [
    {
      en: "Strong consumer appetite for traceable local craftsmanship, organic cotton, and handmade pieces.",
      fr: "Forte appétence des consommateurs pour le fait-main local, le coton bio et la traçabilité.",
    },
    {
      en: "Growth of mobile-first commerce paired with instant Mobile Money (Wave, Orange Money, MTN MoMo).",
      fr: "Essor du trafic mobile combiné au paiement instantané Mobile Money (Wave, Orange Money, MTN MoMo).",
    },
    {
      en: "Short-form video (Reels & TikTok) organically rewards genuine workshop craft without high ad spend.",
      fr: "Les formats courts (Reels & TikTok) valorisent organiquement le geste artisanal en coulisses.",
    },
  ],
  threats: [
    {
      en: "Intense social-media noise and industrial polyester prints mimicking authentic African textiles.",
      fr: "Forte concurrence sur les réseaux sociaux et copies industrielles en polyester bon marché.",
    },
    {
      en: "Rising CPC (cost per click) in Google Ads and Meta Ads squeezing small brand margins.",
      fr: "Hausse continue du coût par clic (SEA / Social Ads) pesant sur les petits budgets.",
    },
    {
      en: "Cart abandonment when sizing clarity, delivery timelines, or mobile payment rails feel uncertain.",
      fr: "Abandons de panier liés aux doutes sur les tailles, délais de livraison ou moyens de paiement.",
    },
  ],
};

export const PERSONA = {
  name: "Aminata Diallo",
  age: 31,
  role: {
    en: "Interior Architect & Design Consultant",
    fr: "Architecte d'Intérieur & Consultante Design",
  },
  location: {
    en: "Based between Abidjan & Dakar · Travels quarterly to Paris & London",
    fr: "Basée entre Abidjan et Dakar · Déplacements trimestriels à Paris et Londres",
  },
  income: {
    en: "Urban Creative & Conscious Spender · 75 000 – 135 000 FCFA ($125–$220) per statement piece",
    fr: "Cadre créative urbaine · Panier moyen 75 000 – 135 000 FCFA (125–220 $) par pièce forte",
  },
  quote: {
    en: "I want clothes woven by real hands with honest cotton—without having to send six Instagram DMs just to find out the price and how to pay.",
    fr: "Je veux porter des pièces tissées par de vraies mains dans un coton honnête, sans envoyer six messages sur Instagram juste pour connaître le prix.",
  },
  bio: {
    en: "Aminata specifies natural stone, timber, and woven textiles for client spaces all week. She buys fewer, enduring garments—about four to five statement pieces per season. She actively seeks out West African artisanal brands, yet leaves slow mobile pages in five seconds and abandons boutiques that hide transparent pricing or take two days to answer on WhatsApp.",
    fr: "Aminata travaille toute la semaine avec le bois, la pierre naturelle et les textiles. Elle achète moins mais mieux : quatre à cinq pièces durables par saison. Elle veut soutenir les artisans ouest-africains, mais quitte immédiatement les sites mobiles lents ou les boutiques sans prix affiché ni réponse rapide sur WhatsApp.",
  },
  goals: [
    {
      en: "Wear breathable, locally crafted organic cotton from client presentations straight to evening dinners.",
      fr: "Porter du coton biologique respirant aussi bien en rendez-vous client qu'en soirée.",
    },
    {
      en: "Know the exact weaving origin, artisan collective, and natural dye story behind each piece.",
      fr: "Connaître l'origine exacte du tissage, l'atelier et l'histoire de la teinture naturelle.",
    },
    {
      en: "Pay in under 60 seconds on her smartphone via Wave, Orange Money, MTN MoMo, or Visa.",
      fr: "Régler en moins de 60 secondes sur mobile via Wave, Orange Money, MTN MoMo ou carte.",
    },
  ],
  frustrations: [
    {
      en: "Heavy legacy websites taking 6+ seconds to load on 4G mobile connections.",
      fr: "Sites WordPress lents mettant plus de 6 secondes à charger en 4G sur téléphone.",
    },
    {
      en: "\"DM for price\" Instagram accounts with missing measurements and slow replies.",
      fr: "Boutiques Instagram « Prix en DM » sans guide de tailles ni transparence.",
    },
    {
      en: "Mass-market polyester imitations marketed falsely as handmade heritage.",
      fr: "Imitations industrielles en polyester vendues à tort comme de l'artisanat local.",
    },
  ],
  channels: [
    {
      name: "Instagram & TikTok Reels",
      share: {
        en: "Daily · Craft reels, loom ASMR, outfit silhouettes",
        fr: "Quotidien · Reels coulisses d'atelier, tissage et coupes",
      },
    },
    {
      name: "WhatsApp Business",
      share: {
        en: "Primary fit advice, Mobile Money links & delivery tracking",
        fr: "Canal privilégié pour conseils taille, liens de paiement et suivi",
      },
    },
    {
      name: "Google Search (SEO/SEA)",
      share: {
        en: "High-intent search ('handcrafted dress made of organic cotton')",
        fr: "Recherche intentionnelle (« robe artisanale en coton biologique »)",
      },
    },
    {
      name: "LinkedIn",
      share: {
        en: "Conscious corporate gifting & creative diaspora network",
        fr: "Cadeaux d'affaires éthiques et réseau diaspora créative",
      },
    },
  ],
  triggers: [
    {
      en: "15-second behind-the-scenes video showing real artisans weaving or painting clay.",
      fr: "Vidéo coulisses de 15 secondes montrant le geste réel du tisserand ou du teinturier.",
    },
    {
      en: "Clean 10% first-order welcome key (ATELIER10) applied automatically in 3 clicks.",
      fr: "Offre de bienvenue -10 % (ATELIER10) débloquée proprement avant un tunnel en 3 clics.",
    },
    {
      en: "Guaranteed WhatsApp / IG DM reply under 1 hour with exact hip/bust sizing check.",
      fr: "Réponse garantie en moins d'1 h sur WhatsApp/IG pour valider les mensurations.",
    },
  ],
};

export const FACEBOOK_ADS = [
  {
    id: "fb-ad-1",
    label: {
      en: "Facebook Ad 01 · Cold Acquisition (Storytelling + 10% Offer + Reminder & SMS)",
      fr: "Publicité Facebook 01 · Acquisition (Storytelling + Offre -10 % + Relance & SMS)",
    },
    objective: {
      en: "Traffic & Lead Capture (Women 25–44 · Ethical Craft & African Diaspora)",
      fr: "Trafic & Capture d'emails (Femmes 25–44 ans · Artisanat éthique & Diaspora)",
    },
    budgetSplit: {
      en: "60% of micro Meta budget · Craft Interests & Lookalikes",
      fr: "60 % du micro-budget Meta · Centres d'intérêt artisanat & Lookalike",
    },
    image: "/images/hero-ochre-dress.jpg",
    primaryText: {
      en: `Every Kosa-Art dress starts 18 hours before a sewing needle ever touches cotton.

Woven from rain-fed organic cotton and finished by local West African artisans—zero polyester, zero factory rush.

Only 6 numbered dresses exist in this week's Harmattan drop (85,000 FCFA / $140). Claim 10% off your first order with code ATELIER10 and check out in 3 clicks via Wave, Orange Money, or card.`,
      fr: `Chaque robe Kosa-Art commence 18 heures avant qu'une aiguille ne touche le tissu.

Coton biologique pluvial filé et teint par nos artisans locaux — zéro polyester, zéro production de masse.

Seulement 6 robes numérotées disponibles dans cette série Harmattan (85 000 FCFA / 140 $). Profitez de -10 % sur votre première commande avec le code ATELIER10 : paiement en 3 clics par Wave, Orange Money ou carte.`,
    },
    headline: {
      en: "18 Hours on the Loom · 10% Off First Order (ATELIER10)",
      fr: "18h de Tissage Artisanal · -10 % Première Commande (ATELIER10)",
    },
    description: {
      en: "Handcrafted dress made of organic cotton · 3-click Wave & Card checkout",
      fr: "Robe artisanale en coton biologique · Commande en 3 clics Wave & Carte",
    },
    cta: { en: "Shop Now", fr: "Commander" },
    reminderTitle: {
      en: "Reminder Ad (Day 2–4 Retargeting for Video/Page Viewers)",
      fr: "Annonce de Rappel (Reciblage J+2 à J+4)",
    },
    reminderCopy: {
      en: "Still thinking about the Handcrafted Organic Cotton Dress? Only 4 of 6 pieces remain in this batch. Your 10% code ATELIER10 is still open—order in 3 clicks or message us on WhatsApp for a size check under 1 hour.",
      fr: "Vous hésitez encore sur notre robe artisanale en coton biologique ? Il ne reste que 4 pièces sur 6. Votre code -10 % ATELIER10 est toujours actif : commandez en 3 clics ou écrivez-nous sur WhatsApp (réponse < 1 h).",
    },
    smsMessage: {
      en: "[Kosa-Art Atelier] Hi Aminata — your -10% welcome code (ATELIER10) for our Handcrafted Organic Cotton Dress (76,500 FCFA / $126) is active. Finish in 3 clicks via Wave/Orange Money: kosa-art.vercel.app — Reply SIZE for fit help under 1h.",
      fr: "[Kosa-Art Atelier] Bonjour Aminata — votre code -10 % (ATELIER10) sur la Robe en Coton Bio (76 500 FCFA) est prêt. Finalisez en 3 clics via Wave/Orange Money : kosa-art.vercel.app — Répondez TAILLE pour un conseil en moins d'1 h.",
    },
  },
  {
    id: "fb-ad-2",
    label: {
      en: "Facebook Ad 02 · Dynamic Retargeting (Cart Abandonment + Scarcity + SMS)",
      fr: "Publicité Facebook 02 · Reciblage Dynamique (Abandon de panier + Rappel SMS)",
    },
    objective: {
      en: "Conversions / Cart Recovery (Add-to-Cart & Website Visitors Past 7 Days)",
      fr: "Conversions / Récupération de panier (Visiteurs & ajouts panier 7 derniers jours)",
    },
    budgetSplit: {
      en: "40% of micro Meta budget · High-Intent Retargeting",
      fr: "40 % du micro-budget Meta · Reciblage à forte intention",
    },
    image: "/images/dress-massa-woven.jpg",
    primaryText: {
      en: `You paused on the Massa Strip-Woven Cotton & Indigo Dress—we held your size aside for 24 hours.

Hand-loomed strip by strip and cured in fermented natural indigo, each piece breathes effortlessly in warm weather.

Complete your order in under 45 seconds using Wave, Orange Money, MTN MoMo, or Systeme.io card and take 10% off today with ATELIER10. Unsure on hip or bust fit? Tap WhatsApp and a tailor replies in under 60 minutes.`,
      fr: `Vous avez consulté la Robe Massa Tissée Bande par Bande & Indigo — nous gardons votre taille de côté pendant 24 heures.

Tissée bande par bande sur métier traditionnel et teinte à l'indigo végétal, chaque pièce reste respirante et structurée.

Finalisez en moins de 45 secondes par Wave, Orange Money, MTN MoMo ou carte avec -10 % (ATELIER10). Un doute sur la taille ? Notre atelier vous répond sur WhatsApp en moins de 60 minutes.`,
    },
    headline: {
      en: "Reserved 24h · Complete in 3 Clicks (-10% ATELIER10)",
      fr: "Réservée 24h · Paiement en 3 Clics (-10 % ATELIER10)",
    },
    description: {
      en: "4 pieces left · Instant Mobile Money · <1h Tailor Sizing Help",
      fr: "4 pièces restantes · Mobile Money · Conseils coupe < 1 h",
    },
    cta: { en: "Complete Order", fr: "Finaliser" },
    reminderTitle: {
      en: "Final Scarcity Reminder (Hour 20–24 Before Batch Closes)",
      fr: "Dernier Rappel Rareté (20h–24h avant clôture du lot)",
    },
    reminderCopy: {
      en: "Last call before this indigo weaving batch closes until next month: 4 Massa dresses left. Apply ATELIER10 for 10% off and confirm in 3 clicks—24h courier in Abidjan/Dakar, 3–4 days to Paris.",
      fr: "Dernier appel avant la fin du lot indigo du mois : 4 robes Massa restantes. Appliquez ATELIER10 (-10 %) et validez en 3 clics — livraison 24–48 h à Abidjan/Dakar, 3–4 j à Paris.",
    },
    smsMessage: {
      en: "[Kosa-Art] Your Massa Indigo Dress (88,200 FCFA w/ -10%) is still in your bag—only 4 woven. Resume via Wave/Card in 1 tap: kosa-art.vercel.app — Text us here for instant sizing check.",
      fr: "[Kosa-Art] Votre Robe Massa Indigo (88 200 FCFA avec -10 %) vous attend — 4 pièces restantes. Reprenez en 1 clic via Wave/Carte : kosa-art.vercel.app — Répondez ici pour vérifier la taille.",
    },
  },
];

export const EXISTING_POSTER_REF = {
  title: {
    en: "Harmattan Atelier Poster · Drop 04",
    fr: "Affiche Atelier Harmattan · Série 04",
  },
  subtitle: {
    en: "18 Hours on the Wooden Loom. Zero Synthetic Fibers.",
    fr: "18 Heures sur Métier Bois. Zéro Fibre Synthétique.",
  },
  caption: {
    en: "Visual poster already published across Kosa-Art's Instagram, Facebook Page & LinkedIn feed. Both automated prospecting flows below link directly back to this campaign poster.",
    fr: "Affiche déjà publiée sur nos pages Instagram, Facebook et LinkedIn Kosa-Art. Les deux séquences d'automatisation ci-contre s'appuient directement sur ce visuel.",
  },
  specs: [
    {
      en: "Flagship: Handcrafted Dress Made of Organic Cotton (85 000 FCFA / $140)",
      fr: "Pièce phare : Robe Artisanale en Coton Bio (85 000 FCFA / 140 $)",
    },
    {
      en: "Offer: -10% Welcome Pass ATELIER10 + 3-Click Mobile Money",
      fr: "Offre : -10 % Code ATELIER10 + Paiement Mobile Money en 3 clics",
    },
  ],
};

export const LINKEDIN_FLOW = {
  existingPostCaption: {
    en: `Last week, our weavers spent 18 hours passing wooden shuttles across narrow cotton warps to complete six yards for one Kosa-Art dress.

When we shifted from handling 5 orders a month in scattered Instagram DMs to a fast 3-click storefront accepting Wave, Orange Money, and cards, one insight stood out: customers don't hesitate to invest in authentic African craft. They abandon slow websites and vague pricing.

Below is our new Harmattan Atelier Poster spotlighting our organic cotton collection. For boutique stockists, creative teams, and thoughtful corporate gifting—what matters most when sourcing local craftsmanship?`,
    fr: `La semaine dernière, nos tisserands ont passé 18 heures à lancer la navette sur métier étroit pour tisser les six mètres de coton biologique d'une seule robe Kosa-Art.

En passant de 5 ventes par mois gérées à la main sur Instagram à une boutique rapide en 3 clics (Wave, Orange Money et carte), nous avons constaté une évidence : nos clientes ne refusent pas le prix du fait-main africain. Elles fuient les sites lents et les prix cachés.

Voici notre affiche Atelier Harmattan mettant en avant notre série en coton bio. Pour les concept-stores, directions créatives et cadeaux d'affaires responsables : quel critère compte le plus pour vous lors d'un achat artisanal ?`,
  },
  dmSteps: [
    {
      step: {
        en: "Step 1 · Connection Note (Triggered after post/poster engagement)",
        fr: "Étape 1 · Demande de connexion (Après interaction sur l'affiche)",
      },
      timing: { en: "Day 0 · Immediate", fr: "Jour 0 · Immédiat" },
      message: {
        en: "Hi Nadia — thank you for engaging with our Harmattan Atelier Poster! I'm scaling Kosa-Art alongside organic cotton weavers in Korhogo & Saint-Louis. Would love to connect and share our seasonal craft drops.",
        fr: "Bonjour Nadia — merci pour votre retour sur notre affiche Atelier Harmattan ! Je développe Kosa-Art avec nos tisserands en coton bio à Korhogo et Saint-Louis. Ravi d'échanger avec vous.",
      },
    },
    {
      step: {
        en: "Step 2 · Value DM Referencing the Existing Poster",
        fr: "Étape 2 · Message ciblé en lien avec l'affiche publiée",
      },
      timing: { en: "+24h after accept", fr: "+24h après acceptation" },
      message: {
        en: "Thanks for connecting, Nadia! Following up on the Harmattan Poster you liked: each piece takes 18–24 hours on local wooden looms using mineral clay and fermented indigo. We offer curated boutique samples & VIP corporate gifting passes (including 10% welcome code ATELIER10). Would you like our 1-page lookbook link?",
        fr: "Merci pour la connexion, Nadia ! Suite à votre intérêt sur notre affiche Harmattan : chaque pièce demande 18 à 24 h de tissage local avec teinture argile et indigo. Nous proposons des commandes d'essai boutique et cadeaux d'entreprise (-10 % avec ATELIER10). Souhaitez-vous le lien direct du lookbook ?",
      },
    },
    {
      step: {
        en: "Step 3 · Soft Direct Checkout & WhatsApp Link",
        fr: "Étape 3 · Relance douce avec lien boutique 3 clics",
      },
      timing: { en: "+4 days if no reply", fr: "+4 jours sans réponse" },
      message: {
        en: "Quick note so it doesn't slip down your inbox, Nadia: our Korhogo organic cotton dress from the poster has 6 pieces remaining in this batch. You can inspect fabric specs or order a studio sample in 3 clicks here: kosa-art.vercel.app. Happy to reply on WhatsApp anytime under 1 hour.",
        fr: "Petit suivi rapide, Nadia : il ne reste que 6 pièces de la robe en coton biologique visible sur notre affiche. Vous pouvez consulter les fiches matières ou commander en 3 clics sur kosa-art.vercel.app (réponse atelier < 1 h sur WhatsApp).",
      },
    },
  ],
};

export interface WhatsAppScenario {
  id: string;
  label: BiText;
  customerTrigger: BiText;
  automatedReply: BiText;
  followUpAction: BiText;
  slaBadge: BiText;
}

export const WHATSAPP_SCENARIOS: WhatsAppScenario[] = [
  {
    id: "wa-poster",
    label: { en: "1. Harmattan Poster Inquiry", fr: "1. Réponse à l'Affiche Harmattan" },
    customerTrigger: {
      en: "Bonjour! I saw your Harmattan Atelier poster on Instagram—is the ochre handcrafted dress made of organic cotton still available in Size M?",
      fr: "Bonjour ! J'ai vu votre affiche Atelier Harmattan sur Instagram — la robe artisanale en coton biologique ocre est-elle encore disponible en M ?",
    },
    automatedReply: {
      en: `Bonjour & welcome to Kosa-Art! Thank you for reaching out from our Harmattan Atelier poster.

Yes — our Handcrafted Dress Made of Organic Cotton is ready in Size M (6 left in this batch).
• Price: 85,000 FCFA / $140 / €130 (76,500 FCFA with your -10% code ATELIER10)
• Craft: 100% organic cotton, 18 hours hand-finishing
• Order in 3 clicks (Wave, Orange Money, MTN MoMo or Card): kosa-art.vercel.app

Would you like our tailor to verify your bust and hip measurements before packing? (Human specialist replies under 1h).`,
      fr: `Bonjour et bienvenue chez Kosa-Art ! Merci pour votre message suite à notre affiche Atelier Harmattan.

Oui — notre Robe Artisanale en Coton Biologique est disponible en taille M (6 pièces restantes dans ce lot).
• Prix : 85 000 FCFA / 140 $ / 130 € (soit 76 500 FCFA avec le code -10 % ATELIER10)
• Savoir-faire : 100 % coton biologique, 18 h de confection artisanale
• Commande en 3 clics (Wave, Orange Money, MTN MoMo ou Carte) : kosa-art.vercel.app

Souhaitez-vous que notre tailleur vérifie vos mensurations avant l'envoi ? (Réponse humaine sous 1 h).`,
    },
    followUpAction: {
      en: "Catalog Card + 1-Tap ATELIER10 Link",
      fr: "Fiche Produit + Lien Direct ATELIER10",
    },
    slaBadge: {
      en: "Auto-reply 12s · Tailor takeover < 35 min",
      fr: "Réponse auto 12 s · Relais humain < 35 min",
    },
  },
  {
    id: "wa-sizing",
    label: { en: "2. Fit & Delivery Check", fr: "2. Taille & Délais Livraison" },
    customerTrigger: {
      en: "I'm between M and L on the hips. Will the Massa strip-woven cotton dress shrink after washing, and how fast do you ship to Abidjan or Paris?",
      fr: "J'hésite entre M et L aux hanches. La robe Massa tissée va-t-elle rétrécir au lavage, et quels sont les délais pour Abidjan ou Paris ?",
    },
    automatedReply: {
      en: `Great question—our weavers pre-wash every cotton bolt in cool rainwater so shrinkage stays below 1%.

For the Massa Strip-Woven Dress (98,000 FCFA / $162), Size M comfortably fits hips 96–104 cm and L fits 104–112 cm thanks to the adjustable braided waist sash.

Delivery windows:
• Abidjan / Dakar courier: 24–48 hours
• Paris / London DHL Express: 3–4 business days

Reply "HOLD M" or "HOLD L" and we'll generate your 3-click Wave / Card link with ATELIER10 (-10%) applied.`,
      fr: `Excellente question — nos artisans pré-lavent chaque bande de coton à l'eau froide : le rétrécissement reste inférieur à 1 %.

Pour la Robe Massa (98 000 FCFA / 162 $), la taille M convient aux hanches 96–104 cm et la taille L aux hanches 104–112 cm grâce à sa ceinture tressée ajustable.

Délais d'expédition :
• Abidjan / Dakar par coursier : 24 à 48 h
• Paris / Londres DHL Express : 3 à 4 jours ouvrés

Répondez « BLOQUER M » ou « BLOQUER L » pour recevoir votre lien Wave / Carte avec -10 % (ATELIER10).`,
    },
    followUpAction: {
      en: "Size Chart + Instant Hold Link",
      fr: "Guide Tailles + Lien Réservation",
    },
    slaBadge: {
      en: "Artisan reply in 22m (<1h SLA)",
      fr: "Réponse artisan en 22 min (SLA < 1 h)",
    },
  },
  {
    id: "wa-abandon",
    label: { en: "3. Mobile Money Recovery", fr: "3. Relance Mobile Money" },
    customerTrigger: {
      en: "I tried paying for the Laterite Earth Set earlier and my Orange Money session timed out—is my 10% welcome code still valid?",
      fr: "J'ai commencé à payer l'ensemble Terre de Latérite tout à l'heure mais ma session Orange Money a expiré — mon code -10 % marche-t-il encore ?",
    },
    automatedReply: {
      en: `We caught your reserved Laterite Earth & Teal Set right away—your 10% code ATELIER10 is still locked in (94,500 FCFA / $157.50 instead of 105,000 FCFA).

Here is your fresh 1-tap checkout link ready for Wave, Orange Money, MTN MoMo, or Visa:
kosa-art.vercel.app/?code=ATELIER10

As soon as it clears, your batch number and courier tracking arrive right here on WhatsApp within the hour.`,
      fr: `Nous avons bien retrouvé votre Ensemble Terre de Latérite — votre code -10 % ATELIER10 reste actif (94 500 FCFA / 157,50 $ au lieu de 105 000 FCFA).

Voici votre lien direct prêt pour Wave, Orange Money, MTN MoMo ou carte :
kosa-art.vercel.app/?code=ATELIER10

Dès validation, vous recevez votre numéro de série et le suivi coursier ici même en moins d'une heure.`,
    },
    followUpAction: {
      en: "Direct 1-Tap Mobile Money Resume",
      fr: "Lien Direct Reprise Mobile Money",
    },
    slaBadge: {
      en: "Triggered 45m after incomplete order",
      fr: "Déclenché 45 min après panier inachevé",
    },
  },
];

export const MAPIRO_EMAILS = [
  {
    day: { en: "Day 0 · Immediate", fr: "Jour 0 · Immédiat" },
    subject: {
      en: "Welcome to Kosa-Art — here is your 10% pass (ATELIER10)",
      fr: "Bienvenue chez Kosa-Art — voici votre code -10 % (ATELIER10)",
    },
    preview: {
      en: "Meet the hands behind our Korhogo & Saint-Louis looms + claim 10% off your first order.",
      fr: "Découvrez les mains derrière nos métiers à tisser + -10 % sur votre première commande.",
    },
    body: {
      en: `Hello,

Thank you for stepping inside Kosa-Art. Instead of sending noisy daily promos, we write only when a fresh bolt of organic cotton leaves the wooden loom.

Your personal 10% welcome code is ATELIER10 — active on any handcrafted dress, woven set, or embroidered tunic in your first order.

Every piece takes between 16 and 26 hours from spun thread to final seam. Apply ATELIER10 in our 3-click checkout (Wave, Orange Money, or card), or reply on WhatsApp for exact sizing help—our studio responds in under an hour.

Warmly from the workshop,
The Kosa-Art Atelier`,
      fr: `Bonjour,

Merci d'entrer dans l'atelier Kosa-Art. Plutôt que des promotions quotidiennes bruyantes, nous vous écrivons uniquement lorsqu'une nouvelle série en coton biologique quitte le métier à tisser.

Votre code de bienvenue (-10 %) est ATELIER10 — valable dès votre première commande sur l'ensemble du catalogue.

Chaque vêtement demande 16 à 26 heures de travail artisanal. Utilisez ATELIER10 lors du paiement en 3 clics (Wave, Orange Money ou carte) ou contactez-nous sur WhatsApp pour valider votre taille en moins d'une heure.

À très vite,
L'Atelier Kosa-Art`,
    },
  },
  {
    day: { en: "Day 3 · Artisan Story", fr: "Jour 3 · Histoire Artisan" },
    subject: {
      en: "18 hours for 6 yards: inside our Korhogo & Djenné workshops",
      fr: "18 heures pour 6 mètres : dans les coulisses de Korhogo et Djenné",
    },
    preview: {
      en: "Why narrow-strip Faso Dan Fani & organic cotton breathes better than factory fabric.",
      fr: "Pourquoi le coton tissé main respire mieux que n'importe quel tissu industriel.",
    },
    body: {
      en: `Hello again,

Factory garments are woven from synthetic rolls in under two minutes. Ours begin with rain-fed savanna cotton spun slowly enough to preserve breathable natural slub across every thread.

Between Korhogo's strip looms and Djenné's fermented clay basins, every yard carries subtle hand rhythm that softens wash after wash.

Your 10% code ATELIER10 waits cleanly inside your bag whenever you're ready.`,
      fr: `Bonjour,

Un vêtement industriel se tisse en deux minutes dans du polyester. Les nôtres naissent d'un coton pluvial filé lentement pour laisser respirer la peau sous climat chaud.

Entre les métiers à pédales de Korhogo et les bassins d'argile de Djenné, chaque mètre porte un relief vivant qui s'assouplit lavage après lavage.

Votre code ATELIER10 (-10 %) reste prêt dans votre panier dès que vous souhaitez essayer votre première pièce.`,
    },
  },
  {
    day: { en: "Day 7 · Care & Proof", fr: "Jour 7 · Entretien & Coupe" },
    subject: {
      en: "3 ways Aminata styles her organic cotton dress (plus cold-wash care)",
      fr: "3 façons de porter votre robe en coton bio (+ guide lavage à froid)",
    },
    preview: {
      en: "From morning studio meetings to evening courtyard dinners + natural indigo care.",
      fr: "Du rendez-vous client au dîner en terrasse + entretien de l'indigo naturel.",
    },
    body: {
      en: `Hello,

Our clients tell us the main question before ordering online isn't loving the fabric—it's knowing how to style it for work and wash fermented indigo safely.

Three simple studio notes:
1. Wear the Handcrafted Organic Cotton Dress with flat leather sandals by day and brass cuffs at night.
2. Rinse natural indigo separately in cool water with mild soap; dry in shade.
3. Unsure on hip or shoulder measurements? Message our WhatsApp concierge—reply under 60 minutes.

Claim -10% with ATELIER10 →`,
      fr: `Bonjour,

La question la plus fréquente de nos clientes concerne la polyvalence au travail et le lavage des teintures végétales.

Trois repères d'atelier simples :
1. Portez la robe en coton biologique avec des sandales en cuir le jour, et des boucles en laiton le soir.
2. Lavez l'indigo naturel séparément à l'eau froide avec un savon doux ; séchage à l'ombre.
3. Un doute sur la carrure ou les hanches ? Écrivez sur WhatsApp — réponse en moins de 60 minutes.

Activer -10 % avec ATELIER10 →`,
    },
  },
  {
    day: { en: "Day 14 · Private Sale", fr: "Jour 14 · Vente Privée" },
    subject: {
      en: "Private 48-hour access: 6 numbered indigo pieces before Instagram drop",
      fr: "Accès privé 48 h : 6 pièces indigo numérotées avant publication Instagram",
    },
    preview: {
      en: "Email subscribers see our small-batch dye vats 48 hours ahead of social feeds.",
      fr: "Nos abonnées découvrent les cuves d'indigo 48 heures avant la mise en ligne publique.",
    },
    body: {
      en: `Hello from the workshop,

Because each fermented indigo vat yields only six to eight dresses per cycle, our email community always unlocks 48 hours of quiet early access before we post a single Reel.

This cycle's private rack includes:
• 4 Massa Strip-Woven Cotton & Indigo Dresses
• 2 Dakar Hand-Appliqué Organic Cotton Dresses

Check out in 3 clicks via Wave, Orange Money, or card before Friday's public release.`,
      fr: `Bonjour depuis l'atelier,

Chaque cuve d'indigo fermenté ne permettant que six à huit pièces par cycle, notre base email bénéficie toujours de 48 heures d'accès privé avant la sortie sur Instagram.

Au programme de cette vente privée :
• 4 Robes Massa Tissées & Indigo
• 2 Robes Dakar à Empiècements Cousus Main

Réglez en 3 clics par Wave, Orange Money ou carte avant l'ouverture publique de vendredi.`,
    },
  },
];

export const SIX_MONTH_ROADMAP = [
  { month: { en: "Baseline", fr: "Départ" }, traffic: 1000, cvr: 0.5, sales: 5, adSpendXOF: 0, emailDb: 120 },
  { month: { en: "Month 1", fr: "Mois 1" }, traffic: 1800, cvr: 1.0, sales: 18, adSpendXOF: 155000, emailDb: 340 },
  { month: { en: "Month 2", fr: "Mois 2" }, traffic: 2600, cvr: 1.25, sales: 33, adSpendXOF: 250000, emailDb: 680 },
  { month: { en: "Month 3", fr: "Mois 3" }, traffic: 3400, cvr: 1.5, sales: 51, adSpendXOF: 335000, emailDb: 1120 },
  { month: { en: "Month 4", fr: "Mois 4" }, traffic: 4200, cvr: 1.65, sales: 69, adSpendXOF: 405000, emailDb: 1650 },
  { month: { en: "Month 5", fr: "Mois 5" }, traffic: 4900, cvr: 1.8, sales: 88, adSpendXOF: 455000, emailDb: 2240 },
  { month: { en: "Month 6", fr: "Mois 6" }, traffic: 5600, cvr: 1.9, sales: 106, adSpendXOF: 490000, emailDb: 2950 },
];
