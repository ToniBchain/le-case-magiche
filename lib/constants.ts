// ============================================================
// Le Case Magiche — Dati centralizzati della proprietà
// ============================================================

// ----------------------------------------------------------
// Types
// ----------------------------------------------------------

export type ImageCategory =
  | "all"
  | "exterior"
  | "casa-magica-1"
  | "casa-magica-2"
  | "pool"
  | "surroundings";

export interface GalleryImage {
  src: string;
  alt: string;
  category: Exclude<ImageCategory, "all">;
  width: number;
  height: number;
  featured?: boolean;
}

export interface AmenityItem {
  label: string;
  icon: string; // nome icona Lucide
}

export interface AmenityGroup {
  title: string;
  icon: string; // nome icona Lucide per il gruppo
  items: AmenityItem[];
}

export interface PointOfInterest {
  name: string;
  distance: string;
  type: "spiaggia" | "terme" | "borgo" | "natura" | "famiglia" | "vino" | "trasporto";
  description: string;
}

export interface Review {
  id: number;
  author: string;
  date: string;
  rating: number;
  text: string;
}

// ----------------------------------------------------------
// Proprietà — info generali
// ----------------------------------------------------------

export const PROPERTY = {
  name: "Le Case Magiche",
  tagline: "Privacy e natura nel cuore della Toscana",
  subtitle: "Casale ristrutturato a Campiglia Marittima",
  fullName: "Le Case Magiche — Poggio al Lupo",
  type: "Casa vacanze / Casale toscano",
  location: "Campiglia Marittima, Toscana",
  province: "Provincia di Livorno",
  region: "Toscana",
  country: "Italia",
  coordinates: { lat: 43.050104, lng: 10.624297 },
  registration: "IT049002C2AFRTZJRA",
  bedrooms: 5,
  bathrooms: 3,
  maxGuests: 10,
  rating: 10,
  reviewCount: 7,
  checkIn: "15:30",
  checkOut: "10:00",
  phone: "+39 000 000 0000", // TODO: inserire numero reale
  email: "info@lecasemagiche.it",
  whatsapp: "39000000000", // TODO: inserire numero reale (senza +)
  address: "Campiglia Marittima, 57021, Livorno, Toscana, Italia",
  googleMapsUrl: "https://maps.google.com/?q=43.050104,10.624297",
} as const;

// ----------------------------------------------------------
// Appartamenti
// ----------------------------------------------------------

export const APARTMENTS = [
  {
    id: "casa-magica-1" as const,
    name: "Casa Magica 1",
    floor: "Piano terra",
    maxGuests: 6,
    bedrooms: 3,
    bathrooms: 2,
    description:
      "3 camere da letto (una matrimoniale con bagno privato, una matrimoniale, una doppia), " +
      "bagno padronale con ampia doccia, ampio salotto con camino, " +
      "sala da pranzo con cucina a vista, terrazza coperta.",
  },
  {
    id: "casa-magica-2" as const,
    name: "Casa Magica 2",
    floor: "Primo piano",
    maxGuests: 4,
    bedrooms: 2,
    bathrooms: 1,
    description:
      "2 camere da letto (una matrimoniale, una doppia), bagno, cucina, " +
      "salotto con camino, ampia terrazza panoramica con vista mare. " +
      "Accesso da scala esterna.",
  },
] as const;

// ----------------------------------------------------------
// Prezzi (placeholder — il proprietario li aggiornerà)
// ----------------------------------------------------------

export const PRICING = {
  "casa-magica-1": { low: 150, mid: 200, high: 280 },
  "casa-magica-2": { low: 120, mid: 160, high: 220 },
  both: { low: 240, mid: 320, high: 450 },
  cleaningFee: 80,
  seasons: {
    low: "Novembre — Marzo",
    mid: "Aprile — Giugno, Settembre — Ottobre",
    high: "Luglio — Agosto, festivi",
  },
} as const;

/** Determina la stagione in base al mese (0-indexed) */
export function getSeason(month: number): "low" | "mid" | "high" {
  if (month >= 6 && month <= 7) return "high"; // Luglio-Agosto
  if (month >= 3 && month <= 5) return "mid"; // Aprile-Giugno
  if (month >= 8 && month <= 9) return "mid"; // Settembre-Ottobre
  return "low"; // Novembre-Marzo
}

// ----------------------------------------------------------
// Catalogo immagini — 80 foto reali classificate e rinominate
// ----------------------------------------------------------

export const GALLERY_IMAGES: GalleryImage[] = [
  // === Esterni (11 foto) ===
  { src: "/images/exterior/ext-facade-vintage-car.jpg", alt: "Facciata in pietra del casale con auto d'epoca e cipressi", category: "exterior", width: 1600, height: 1067, featured: true },
  { src: "/images/exterior/ext-entrance-gate.jpg", alt: "Cancello d'ingresso con vialetto in mattoni e grande albero", category: "exterior", width: 1600, height: 1067 },
  { src: "/images/exterior/ext-courtyard-tree.jpg", alt: "Cortile interno con albero maestoso e facciata in pietra con persiane verdi", category: "exterior", width: 1600, height: 1067 },
  { src: "/images/exterior/ext-facade-garden-path.jpg", alt: "Facciata del casale con giardino fiorito, ombrellone e sentiero in pietra", category: "exterior", width: 1600, height: 1067 },
  { src: "/images/exterior/ext-entrance-door-shutters.jpg", alt: "Porta d'ingresso con persiane verdi e arco in pietra", category: "exterior", width: 1600, height: 1067 },
  { src: "/images/exterior/ext-terrace-view-olives.jpg", alt: "Vista dalla terrazza attraverso le colonne verso l'uliveto e il giardino", category: "exterior", width: 1600, height: 1067 },
  { src: "/images/exterior/ext-courtyard-aerial-view.jpg", alt: "Vista dall'alto del cortile con vele ombreggianti, giardino e colline", category: "exterior", width: 1600, height: 1067 },
  { src: "/images/exterior/ext-casale-full-facade.jpg", alt: "Casale in pietra visto dal giardino con persiane verdi e ombrellone", category: "exterior", width: 1600, height: 1067 },
  { src: "/images/exterior/ext-casale-garden-wide.jpg", alt: "Panoramica del casale dal giardino con ulivi e grande cielo toscano", category: "exterior", width: 1600, height: 1067 },
  { src: "/images/exterior/ext-olive-grove-chairs.jpg", alt: "Angolo relax sotto gli ulivi con sdraio, libro e bevande", category: "exterior", width: 1600, height: 1067 },
  { src: "/images/exterior/ext-olive-grove-relax.jpg", alt: "Due sdraio nell'uliveto immersi nel verde della tenuta", category: "exterior", width: 1600, height: 1067 },

  // === Piscina (6 foto) ===
  { src: "/images/pool/pool-panoramic-hills.jpg", alt: "Piscina privata con vista panoramica sulle colline toscane", category: "pool", width: 1600, height: 1067, featured: true },
  { src: "/images/pool/pool-garden-stairs.jpg", alt: "Giardino con scalinata che scende alla zona piscina con lettini e ombrelloni", category: "pool", width: 1600, height: 1067 },
  { src: "/images/pool/pool-loungers-geraniums.jpg", alt: "Piscina con lettini, ombrelloni e gerani rossi fioriti", category: "pool", width: 1600, height: 1067 },
  { src: "/images/pool/pool-geraniums-golden-hour.jpg", alt: "Piscina al tramonto con gerani rossi in primo piano e luce dorata", category: "pool", width: 1600, height: 1067 },
  { src: "/images/pool/pool-full-view-umbrellas.jpg", alt: "Vista completa della piscina con ombrelloni, lettini e alberi tutto intorno", category: "pool", width: 1600, height: 1067 },
  { src: "/images/pool/pool-palm-frond-turquoise.jpg", alt: "Acqua turchese della piscina vista attraverso foglie di palma con ombrelloni", category: "pool", width: 1600, height: 1067 },

  // === Casa Magica 1 — piano terra (39 foto) ===
  // Salotto e zona giorno
  { src: "/images/casa-magica-1/cm1-glass-door-entrance.jpg", alt: "Porta a vetri d'ingresso con vista sul salotto con travi a vista", category: "casa-magica-1", width: 1600, height: 1067 },
  { src: "/images/casa-magica-1/cm1-living-fireplace-arch.jpg", alt: "Salotto con camino in pietra, arco e divano — Casa Magica 1", category: "casa-magica-1", width: 1600, height: 1067, featured: true },
  { src: "/images/casa-magica-1/cm1-living-fireplace-sofa.jpg", alt: "Salotto con camino, TV e divano sotto le travi in legno", category: "casa-magica-1", width: 1600, height: 1067 },
  { src: "/images/casa-magica-1/cm1-living-detail-flowers.jpg", alt: "Dettaglio del salotto con camino, divano e fiori viola", category: "casa-magica-1", width: 1600, height: 1067 },
  { src: "/images/casa-magica-1/cm1-sofa-cushions-detail.jpg", alt: "Divano con cuscini colorati in stile toscano", category: "casa-magica-1", width: 1600, height: 1067 },
  { src: "/images/casa-magica-1/cm1-detail-ceramic-rooster.jpg", alt: "Dettaglio decorativo: gallo in ceramica nella nicchia del muro", category: "casa-magica-1", width: 1600, height: 1067 },
  { src: "/images/casa-magica-1/cm1-credenza-flowers-lamp.jpg", alt: "Credenza con fiori e lampada, cucina visibile sullo sfondo", category: "casa-magica-1", width: 1600, height: 1067 },
  { src: "/images/casa-magica-1/cm1-living-to-kitchen.jpg", alt: "Passaggio dal salotto alla cucina con scala e credenza", category: "casa-magica-1", width: 1600, height: 1067 },
  { src: "/images/casa-magica-1/cm1-living-from-dining.jpg", alt: "Salotto visto dalla zona pranzo con credenza e divani", category: "casa-magica-1", width: 1600, height: 1067 },
  { src: "/images/casa-magica-1/cm1-living-wide-angle.jpg", alt: "Vista ampia del salotto con camino e finestre ad arco", category: "casa-magica-1", width: 1600, height: 1067 },
  { src: "/images/casa-magica-1/cm1-living-credenza-clock.jpg", alt: "Dettaglio del salotto con credenza, orologio e lampada", category: "casa-magica-1", width: 1600, height: 1067 },
  // Cucina e sala da pranzo
  { src: "/images/casa-magica-1/cm1-kitchen-dining-table.jpg", alt: "Cucina con piastrelle decorate, tavolo da pranzo e lampada rustica", category: "casa-magica-1", width: 1600, height: 1067 },
  { src: "/images/casa-magica-1/cm1-kitchen-dining-detail.jpg", alt: "Dettaglio zona pranzo con cesto di frutta e armadio in legno", category: "casa-magica-1", width: 1600, height: 1067 },
  { src: "/images/casa-magica-1/cm1-dining-area-wide.jpg", alt: "Sala da pranzo con utensili a parete e vista sul salotto", category: "casa-magica-1", width: 1600, height: 1067 },
  { src: "/images/casa-magica-1/cm1-kitchen-countertop.jpg", alt: "Piano cucina con elettrodomestici e piastrelle in maiolica", category: "casa-magica-1", width: 1600, height: 1067 },
  // Terrazza coperta
  { src: "/images/casa-magica-1/cm1-terrace-breakfast.jpg", alt: "Colazione nella terrazza coperta con vista sul giardino", category: "casa-magica-1", width: 1600, height: 1067 },
  { src: "/images/casa-magica-1/cm1-terrace-entrance.jpg", alt: "Ingresso della terrazza coperta con muro in pietra e fiori", category: "casa-magica-1", width: 1600, height: 1067 },
  { src: "/images/casa-magica-1/cm1-terrace-breakfast-closeup.jpg", alt: "Primo piano della colazione in terrazza con cornetti e caffè", category: "casa-magica-1", width: 1600, height: 1067 },
  { src: "/images/casa-magica-1/cm1-terrace-from-outside.jpg", alt: "Terrazza coperta vista dall'esterno con persiane verdi e tavola apparecchiata", category: "casa-magica-1", width: 1600, height: 1067 },
  { src: "/images/casa-magica-1/cm1-terrace-garden-view.jpg", alt: "Terrazza coperta con ampia vista sul giardino e gli ulivi", category: "casa-magica-1", width: 1600, height: 1067 },
  // Corridoio
  { src: "/images/casa-magica-1/cm1-hallway-doors.jpg", alt: "Corridoio con porte del bagno e della camera da letto", category: "casa-magica-1", width: 1600, height: 1067 },
  { src: "/images/casa-magica-1/cm1-hallway-to-bedroom.jpg", alt: "Corridoio verso la camera con armadio visibile", category: "casa-magica-1", width: 1600, height: 1067 },
  // Camera matrimoniale principale (tende rosse)
  { src: "/images/casa-magica-1/cm1-master-bedroom-red.jpg", alt: "Camera matrimoniale con tende rosse, ventilatore a soffitto e quadri", category: "casa-magica-1", width: 1600, height: 1067 },
  { src: "/images/casa-magica-1/cm1-master-bedroom-wardrobe.jpg", alt: "Camera matrimoniale con armadio e tende rosse", category: "casa-magica-1", width: 1600, height: 1067 },
  { src: "/images/casa-magica-1/cm1-master-bedroom-frontal.jpg", alt: "Vista frontale della camera matrimoniale con quadri sopra il letto", category: "casa-magica-1", width: 1600, height: 1067 },
  // Bagno padronale
  { src: "/images/casa-magica-1/cm1-bathroom-double-sink.jpg", alt: "Bagno padronale con doppio lavabo e specchiera", category: "casa-magica-1", width: 1600, height: 1067 },
  { src: "/images/casa-magica-1/cm1-bathroom-shower.jpg", alt: "Bagno padronale con doccia, bidet e scaldasalviette", category: "casa-magica-1", width: 1600, height: 1067 },
  { src: "/images/casa-magica-1/cm1-powder-room.jpg", alt: "Bagno di servizio con lavabo e vista sull'arco del salotto", category: "casa-magica-1", width: 1600, height: 1067 },
  // Camera singola (tende verdi)
  { src: "/images/casa-magica-1/cm1-single-bedroom-green.jpg", alt: "Camera singola con tende verdi, arte colorata e decorazioni", category: "casa-magica-1", width: 1600, height: 1067 },
  { src: "/images/casa-magica-1/cm1-single-bedroom-green-alt.jpg", alt: "Camera singola con scrivania e armadio, tende verdi", category: "casa-magica-1", width: 1600, height: 1067 },
  { src: "/images/casa-magica-1/cm1-desk-detail-green.jpg", alt: "Dettaglio scrivania con fiori e finestra con vista sul giardino", category: "casa-magica-1", width: 1600, height: 1067 },
  { src: "/images/casa-magica-1/cm1-single-bed-detail.jpg", alt: "Letto singolo con fiori in primo piano", category: "casa-magica-1", width: 1600, height: 1067 },
  // Camera singola/doppia
  { src: "/images/casa-magica-1/cm1-single-bedroom-wide.jpg", alt: "Camera singola con cassapanca, quadri e copriletto decorato", category: "casa-magica-1", width: 1600, height: 1067 },
  // Camera matrimoniale con bagno en-suite (copriletto blu)
  { src: "/images/casa-magica-1/cm1-bedroom-blue-ensuite.jpg", alt: "Camera matrimoniale con copriletto blu e ventilatore a soffitto", category: "casa-magica-1", width: 1600, height: 1067 },
  { src: "/images/casa-magica-1/cm1-bedroom-blue-bath-door.jpg", alt: "Camera matrimoniale blu con porta del bagno privato", category: "casa-magica-1", width: 1600, height: 1067 },
  { src: "/images/casa-magica-1/cm1-ensuite-shower.jpg", alt: "Bagno privato con doccia della camera matrimoniale", category: "casa-magica-1", width: 1600, height: 1067 },
  { src: "/images/casa-magica-1/cm1-ensuite-sink-detail.jpg", alt: "Dettaglio lavabo del bagno privato con fiori", category: "casa-magica-1", width: 1600, height: 1067 },
  { src: "/images/casa-magica-1/cm1-ensuite-from-bedroom.jpg", alt: "Bagno privato visto dalla camera con letto in primo piano", category: "casa-magica-1", width: 1600, height: 1067 },
  // Altra camera
  { src: "/images/casa-magica-1/cm1-bedroom-blue-wardrobe.jpg", alt: "Camera con copriletto blu, armadio in legno e ventilatore", category: "casa-magica-1", width: 1600, height: 1067 },

  // === Casa Magica 2 — primo piano (24 foto) ===
  // Ingresso e terrazza
  { src: "/images/casa-magica-2/cm2-terrace-entrance.jpg", alt: "Ingresso al primo piano con persiane verdi e facciata in pietra", category: "casa-magica-2", width: 1600, height: 1067 },
  { src: "/images/casa-magica-2/cm2-glass-door-hill-view.jpg", alt: "Porta a vetri con vista sulle colline attraverso la terrazza", category: "casa-magica-2", width: 1600, height: 1067 },
  // Cucina
  { src: "/images/casa-magica-2/cm2-kitchen-retro-tiles.jpg", alt: "Cucina con piastrelle retrò a fiori, mobili in legno e forno", category: "casa-magica-2", width: 1600, height: 1067 },
  { src: "/images/casa-magica-2/cm2-kitchen-flowers.jpg", alt: "Cucina con fiori, piastrelle colorate e pavimento in cotto", category: "casa-magica-2", width: 1600, height: 1067 },
  // Salotto e zona giorno
  { src: "/images/casa-magica-2/cm2-living-dining-fireplace.jpg", alt: "Salotto con tavolo da pranzo, divano floreale e camino — Casa Magica 2", category: "casa-magica-2", width: 1600, height: 1067, featured: true },
  { src: "/images/casa-magica-2/cm2-credenza-plates-detail.jpg", alt: "Dettaglio credenza in legno con piatti e tazze colorate", category: "casa-magica-2", width: 1600, height: 1067 },
  { src: "/images/casa-magica-2/cm2-living-from-sofa.jpg", alt: "Salotto visto dal divano con camino e finestre a losanga", category: "casa-magica-2", width: 1600, height: 1067 },
  { src: "/images/casa-magica-2/cm2-chair-cushion-detail.jpg", alt: "Dettaglio sedia rustica con cuscino rosa in tessuto", category: "casa-magica-2", width: 1600, height: 1067 },
  { src: "/images/casa-magica-2/cm2-living-panoramic.jpg", alt: "Vista panoramica del salotto con camino, divano e porta aperta sulla terrazza", category: "casa-magica-2", width: 1600, height: 1067 },
  { src: "/images/casa-magica-2/cm2-living-fireplace-terrace.jpg", alt: "Camino con porta aperta sulla terrazza, poltrona e tappeto a righe", category: "casa-magica-2", width: 1600, height: 1067 },
  { src: "/images/casa-magica-2/cm2-fireplace-candles-detail.jpg", alt: "Dettaglio mensola del camino con portacandele in vetro blu", category: "casa-magica-2", width: 1600, height: 1067 },
  // Bagno
  { src: "/images/casa-magica-2/cm2-bathroom-bathtub.jpg", alt: "Bagno con vasca-doccia, specchio rotondo e piastrelle geometriche", category: "casa-magica-2", width: 1600, height: 1067 },
  { src: "/images/casa-magica-2/cm2-bathroom-towel-detail.jpg", alt: "Dettaglio bagno con asciugamano e finestra con luce naturale", category: "casa-magica-2", width: 1600, height: 1067 },
  { src: "/images/casa-magica-2/cm2-bathroom-bidet-toilet.jpg", alt: "Bagno con bidet, WC e piastrelle con greche blu", category: "casa-magica-2", width: 1600, height: 1067 },
  // Corridoio
  { src: "/images/casa-magica-2/cm2-hallway-shelf-flowers.jpg", alt: "Corridoio con scaffale in legno tornito e fiori viola", category: "casa-magica-2", width: 1600, height: 1067 },
  { src: "/images/casa-magica-2/cm2-hallway-dining-bedroom.jpg", alt: "Vista corridoio con zona pranzo a sinistra e camera da letto a destra", category: "casa-magica-2", width: 1600, height: 1067 },
  // Camera matrimoniale (quadro papaveri)
  { src: "/images/casa-magica-2/cm2-master-bedroom-poppy.jpg", alt: "Camera matrimoniale con quadro di papaveri toscani e copriletto turchese", category: "casa-magica-2", width: 1600, height: 1067 },
  { src: "/images/casa-magica-2/cm2-master-bedroom-wardrobe.jpg", alt: "Camera matrimoniale con armadio scuro e tende turchesi, vista sulle colline", category: "casa-magica-2", width: 1600, height: 1067 },
  // Camera singola (tende arancioni)
  { src: "/images/casa-magica-2/cm2-single-bedroom-orange.jpg", alt: "Camera singola con scrivania arancione, copriletto floreale e applique", category: "casa-magica-2", width: 1600, height: 1067 },
  { src: "/images/casa-magica-2/cm2-single-bedroom-wide.jpg", alt: "Camera singola con scrivania arancione e vista panoramica sulle colline", category: "casa-magica-2", width: 1600, height: 1067 },
  { src: "/images/casa-magica-2/cm2-single-bedroom-alt.jpg", alt: "Camera singola vista dall'ingresso con letto, comodino e corridoio", category: "casa-magica-2", width: 1600, height: 1067 },
  // Terrazza panoramica
  { src: "/images/casa-magica-2/cm2-terrace-wine-panorama.jpg", alt: "Terrazza coperta con vino rosso e vista panoramica sulle colline toscane", category: "casa-magica-2", width: 1600, height: 1067 },
  { src: "/images/casa-magica-2/cm2-terrace-wine-sea-view.jpg", alt: "Calici di vino in terrazza con vista sulla costa e il mare in lontananza", category: "casa-magica-2", width: 1600, height: 1067 },
  { src: "/images/casa-magica-2/cm2-terrace-door-olives.jpg", alt: "Terrazza con tavola apparecchiata, persiana verde aperta e vista sugli ulivi", category: "casa-magica-2", width: 1600, height: 1067 },
];

// ----------------------------------------------------------
// Filtri galleria
// ----------------------------------------------------------

export const GALLERY_FILTERS: { label: string; value: ImageCategory }[] = [
  { label: "Tutto", value: "all" },
  { label: "Esterni", value: "exterior" },
  { label: "Piscina", value: "pool" },
  { label: "Casa Magica 1", value: "casa-magica-1" },
  { label: "Casa Magica 2", value: "casa-magica-2" },
  // "Dintorni" verrà aggiunto quando saranno disponibili foto dei dintorni
];

// ----------------------------------------------------------
// Amenities
// ----------------------------------------------------------

export const AMENITIES: AmenityGroup[] = [
  {
    title: "Casa & Comfort",
    icon: "Home",
    items: [
      { label: "Wi-Fi gratuito (50+ Mbps)", icon: "Wifi" },
      { label: "Riscaldamento", icon: "Thermometer" },
      { label: "Camino in ogni appartamento", icon: "Flame" },
      { label: "TV satellitare", icon: "Tv" },
      { label: "Lettore DVD", icon: "Disc" },
      { label: "Impianto stereo", icon: "Music" },
      { label: "Biancheria inclusa", icon: "BedDouble" },
      { label: "Asciugamani forniti", icon: "Bath" },
      { label: "Asciugacapelli", icon: "Wind" },
      { label: "Ferro da stiro", icon: "Shirt" },
      { label: "Libri e giochi da tavolo", icon: "BookOpen" },
    ],
  },
  {
    title: "Cucina",
    icon: "ChefHat",
    items: [
      { label: "Cucina completamente attrezzata", icon: "CookingPot" },
      { label: "Frigorifero", icon: "Refrigerator" },
      { label: "Forno", icon: "Microwave" },
      { label: "Piano cottura", icon: "Flame" },
      { label: "Lavastoviglie", icon: "GlassWater" },
      { label: "Microonde", icon: "Microwave" },
      { label: "Macchina del caffè", icon: "Coffee" },
      { label: "Bollitore", icon: "CupSoda" },
      { label: "Tostapane", icon: "Sandwich" },
      { label: "Frullatore", icon: "Blend" },
      { label: "Piatti, posate e bicchieri", icon: "UtensilsCrossed" },
    ],
  },
  {
    title: "Esterni & Piscina",
    icon: "TreePine",
    items: [
      { label: "Piscina privata 6×12m", icon: "Waves" },
      { label: "Giardino recintato 1000mq", icon: "Fence" },
      { label: "200 alberi di ulivo", icon: "TreeDeciduous" },
      { label: "Barbecue a carbonella", icon: "Beef" },
      { label: "Mobili da giardino", icon: "Armchair" },
      { label: "Parcheggio privato (4 posti)", icon: "Car" },
      { label: "Illuminazione esterna", icon: "Lightbulb" },
      { label: "Vista mare dalla terrazza", icon: "Eye" },
      { label: "Terrazza coperta", icon: "Umbrella" },
    ],
  },
  {
    title: "Famiglia & Animali",
    icon: "Heart",
    items: [
      { label: "Animali ammessi (cani e gatti)", icon: "PawPrint" },
      { label: "Max 2 animali, fino a 25kg", icon: "PawPrint" },
      { label: "Seggiolone per bambini", icon: "Baby" },
      { label: "Giardino sicuro e recintato", icon: "ShieldCheck" },
      { label: "Cortile privato", icon: "TreePine" },
    ],
  },
  {
    title: "Sicurezza",
    icon: "Shield",
    items: [
      { label: "Rilevatore di fumo", icon: "Siren" },
      { label: "Rilevatore di monossido di carbonio", icon: "Siren" },
      { label: "Estintore", icon: "FireExtinguisher" },
      { label: "Illuminazione esterna", icon: "Lightbulb" },
      { label: "Cortile interamente recintato", icon: "Fence" },
    ],
  },
];

// ----------------------------------------------------------
// Punti di interesse
// ----------------------------------------------------------

export const POINTS_OF_INTEREST: PointOfInterest[] = [
  {
    name: "Campiglia Marittima",
    distance: "5 min",
    type: "borgo",
    description: "Borgo medievale con vista panoramica sulla costa. Ristoranti, negozi e la Pieve di San Giovanni.",
  },
  {
    name: "Terme di Calidario",
    distance: "10 min",
    type: "terme",
    description: "Laghetto termale naturale all'aperto con acqua a 36°C. Relax immersi nella natura.",
  },
  {
    name: "Spiaggia di Baratti",
    distance: "15 min",
    type: "spiaggia",
    description: "Baia etrusca con acque cristalline e pineta. Ideale per famiglie con bambini.",
  },
  {
    name: "San Vincenzo e Dog Beach",
    distance: "16 min",
    type: "spiaggia",
    description: "Spiagge di sabbia fine e Dog Beach attrezzata per vacanze con il vostro cane.",
  },
  {
    name: "Bolgheri e Strada del Vino",
    distance: "25 min",
    type: "vino",
    description: "Il famoso Viale dei Cipressi, cantine di Supertuscan e ristoranti tipici.",
  },
  {
    name: "Traghetto Isola d'Elba",
    distance: "20 min",
    type: "trasporto",
    description: "Porto di Piombino per raggiungere l'Isola d'Elba in traghetto. Escursione perfetta in giornata.",
  },
  {
    name: "Cavallino Matto",
    distance: "15 min",
    type: "famiglia",
    description: "Il parco divertimenti più grande della Toscana. Perfetto per famiglie con bambini.",
  },
  {
    name: "Parco Archeominerario",
    distance: "8 min",
    type: "natura",
    description: "Le antiche miniere etrusche di San Silvestro. Tour guidati nella storia millenaria.",
  },
];

// ----------------------------------------------------------
// Recensioni
// ----------------------------------------------------------

export const REVIEWS: Review[] = [
  {
    id: 1,
    author: "Marco e Giulia",
    date: "Agosto 2024",
    rating: 10,
    text: "Un posto magico, come dice il nome. La piscina è fantastica e il giardino enorme è perfetto per i bambini. La vista dalla terrazza del primo piano al tramonto è indimenticabile. Torneremo sicuramente!",
  },
  {
    id: 2,
    author: "Thomas K.",
    date: "Luglio 2024",
    rating: 10,
    text: "Perfetto per le nostre vacanze in famiglia. Due appartamenti indipendenti ci hanno dato privacy e spazio. La posizione è ideale per esplorare tutta la costa e l'entroterra toscano.",
  },
  {
    id: 3,
    author: "Sophie et Pierre",
    date: "Giugno 2024",
    rating: 10,
    text: "La maison est magnifique et très bien entretenue. La piscine est un rêve. La propriétaire est très accueillante. Nous recommandons vivement ce lieu pour des vacances reposantes en Toscane.",
  },
  {
    id: 4,
    author: "Famiglia Rossi",
    date: "Agosto 2023",
    rating: 10,
    text: "Abbiamo portato anche il nostro cane e si è trovato benissimo nel giardino recintato. La casa è spaziosa, pulita e con tutto il necessario. Le terme di Calidario a pochi minuti sono un plus incredibile.",
  },
  {
    id: 5,
    author: "Anna e Luca",
    date: "Settembre 2023",
    rating: 10,
    text: "Soggiorno perfetto a settembre. Piscina ancora calda, spiagge vicine senza folla, cantine di Bolgheri raggiungibili in mezz'ora. La casa ha un fascino autentico toscano. Consigliatissima.",
  },
  {
    id: 6,
    author: "Hans und Maria",
    date: "Luglio 2023",
    rating: 10,
    text: "Ein wunderschönes Ferienhaus in der Toskana. Der Pool ist groß und sauber, der Garten wunderschön. Perfekte Lage zwischen Meer und Hügeln. Wir kommen gerne wieder!",
  },
  {
    id: 7,
    author: "Chiara B.",
    date: "Giugno 2023",
    rating: 10,
    text: "Privacy totale, immersi nel verde con una vista spettacolare. La casa ha due appartamenti indipendenti, ideali per due famiglie che viaggiano insieme. La piscina è grande e ben tenuta.",
  },
];

// ----------------------------------------------------------
// Regole della casa
// ----------------------------------------------------------

export const HOUSE_RULES = [
  { rule: "Check-in dalle 15:30", icon: "Clock" },
  { rule: "Check-out entro le 10:00", icon: "Clock" },
  { rule: "Non fumatori (vietato fumare)", icon: "Ban" },
  { rule: "No feste o eventi", icon: "Ban" },
  { rule: "Animali ammessi (cani/gatti < 25kg, max 2)", icon: "PawPrint" },
  { rule: "Piscina aperta 1 giugno — 30 settembre", icon: "Waves" },
  { rule: "Documento d'identità richiesto al check-in", icon: "IdCard" },
  { rule: "Bambini benvenuti (0-17 anni)", icon: "Baby" },
] as const;

// ----------------------------------------------------------
// Feature highlights (per sezione About)
// ----------------------------------------------------------

export const HIGHLIGHTS = [
  { label: "Piscina privata 6×12m", icon: "Waves", description: "Aperta da giugno a settembre" },
  { label: "Giardino recintato", icon: "TreePine", description: "1000mq di verde sicuro" },
  { label: "Wi-Fi gratuito", icon: "Wifi", description: "Oltre 50 Mbps" },
  { label: "Parcheggio privato", icon: "Car", description: "4 posti auto" },
  { label: "Vista mare", icon: "Eye", description: "Dalla terrazza di Casa Magica 2" },
  { label: "Pet friendly", icon: "PawPrint", description: "Cani e gatti benvenuti" },
  { label: "2 appartamenti", icon: "Home", description: "Indipendenti, 10 posti totali" },
  { label: "Barbecue", icon: "Beef", description: "A carbonella, nel giardino" },
] as const;

// ----------------------------------------------------------
// Statistiche (per sezione About)
// ----------------------------------------------------------

export const STATS = [
  { value: "10", label: "Ospiti max" },
  { value: "5", label: "Camere da letto" },
  { value: "3", label: "Bagni" },
  { value: "200", label: "Ulivi" },
] as const;

// ----------------------------------------------------------
// Link di navigazione
// ----------------------------------------------------------

export const NAV_LINKS = [
  { label: "Chi siamo", href: "#about" },
  { label: "Galleria", href: "#gallery" },
  { label: "Servizi", href: "#amenities" },
  { label: "Posizione", href: "#location" },
  { label: "Recensioni", href: "#reviews" },
  { label: "Prenota", href: "#booking" },
] as const;

// ----------------------------------------------------------
// Descrizione proprietà (per sezione About)
// ----------------------------------------------------------

export const ABOUT_TEXT = {
  paragraph1:
    "Nelle colline di Campiglia Marittima, un piccolo borgo medievale che domina " +
    "la Costa degli Etruschi, sorge \"Poggio al Lupo\": la nostra casa colonica " +
    "ristrutturata, immersa in una tenuta con 200 ulivi e piscina privata esclusiva.",
  paragraph2:
    "La casa è divisa in due appartamenti indipendenti — La Casa Magica 1 al piano " +
    "terra con 6 posti letto e La Casa Magica 2 al primo piano con 4 posti letto — " +
    "perfetti per famiglie o gruppi di amici che desiderano condividere la vacanza " +
    "mantenendo la propria privacy.",
  paragraph3:
    "Il giardino di 1000 metri quadrati, interamente recintato, è il luogo ideale " +
    "per rilassarsi, giocare con i bambini o organizzare una grigliata sotto le stelle. " +
    "A pochi minuti dal mare, dalle terme naturali e dai borghi più belli della Toscana.",
} as const;
