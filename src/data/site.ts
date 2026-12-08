/**
 * Contenuti e contatti di Localino Bistrot.
 *
 * Da confermare con il titolare prima della pubblicazione definitiva:
 * - Numero di telefono (`contact.phoneDisplay` / `contact.phoneHref`)
 * - Orari ufficiali (`openingHours`)
 * - Link al menù ufficiale (`menuUrl`)
 * - Eventuali URL di Privacy Policy e Cookie Policy (`legal`)
 * - Sostituzione delle fotografie provvisorie in `public/images/` con scatti reali del locale
 */

export interface OpeningHour {
  days: string;
  hours: string;
}

export interface CuisineCategory {
  id: string;
  title: string;
  note: string;
  image: string;
  alt: string;
}

export interface EditorialDetail {
  id: string;
  caption: string;
  image: string;
  alt: string;
}

export interface GalleryPhoto {
  id: string;
  image: string;
  alt: string;
  caption: string;
  span: "large" | "tall" | "wide" | "standard";
}

export const siteConfig = {
  name: "Localino Bistrot",
  shortName: "Localino",
  address: {
    street: "Piazza Torquato Tasso 4",
    postalCode: "44121",
    city: "Ferrara",
    country: "Italia",
    full: "Piazza Torquato Tasso 4, 44121 Ferrara",
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Localino+Bistrot+Piazza+Torquato+Tasso+4+44121+Ferrara",
    googleMapsEmbedUrl:
      "https://maps.google.com/maps?q=Piazza%20Torquato%20Tasso%204,%2044121%20Ferrara&t=&z=16&ie=UTF8&iwloc=&output=embed",
  },
  contact: {
    // Numero pubblicamente indicato; da verificare con il titolare prima della pubblicazione.
    phoneDisplay: "+39 334 181 9417",
    phoneHref: "tel:+393341819417",
    bookingUrl: null as string | null,
  },
  social: {
    instagramHandle: "@localinobistrot.fe",
    instagramUrl: "https://www.instagram.com/localinobistrot.fe/",
  },
  // Link al menù ufficiale (PDF o pagina dedicata) da inserire quando disponibile.
  menuUrl: null as string | null,

  // Orari ufficiali — attivare solo dopo verifica diretta con il titolare.
  openingHours: null as OpeningHour[] | null,

  // Pagine legali e dati societari (Art. 35 DPR 633/72, Art. 2250 c.c., Reg. UE 2016/679).
  // NOTA: verificare ragione sociale, P.IVA ed eventuale email/PEC con il titolare prima del go-live.
  legal: {
    ragioneSociale: "Il Localino S.n.c. di Marinella Biavati e C.",
    partitaIva: "02131370385",
    codiceFiscale: "02131370385",
    sedeLegale: "Piazza Torquato Tasso 4, 44121 Ferrara (FE)",
    rea: null as string | null,
    email: null as string | null,
    pec: null as string | null,
    privacyPolicyUrl: "/privacy-policy",
    cookiePolicyUrl: "/cookie-policy",
    lastUpdated: "Dicembre 2026",
  },
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "La cucina", href: "#la-cucina" },
  { label: "Il locale", href: "#il-locale" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contatti", href: "#contatti" },
];

export const cuisineCategories: CuisineCategory[] = [
  {
    id: "primi",
    title: "Primi piatti",
    note: "Pasta e ricette della tradizione emiliana e italiana, riletti con misura.",
    image: "/images/cucina-primi-piatti.jpg",
    alt: "Primo piatto di pasta servito su ceramica chiara",
  },
  {
    id: "specialita",
    title: "Specialità della cucina",
    note: "Piatti del giorno e abbinamenti mediterranei pensati per la stagione.",
    image: "/images/cucina-specialita.jpg",
    alt: "Antipasto mediterraneo con burrata impiattato su ceramica",
  },
  {
    id: "secondi",
    title: "Secondi e proposte di carne",
    note: "Cotture curate e contorni essenziali, senza troppe complicazioni.",
    image: "/images/cucina-secondi-carne.jpg",
    alt: "Secondo piatto di carne con fondo bruno e contorni",
  },
  {
    id: "dolci",
    title: "Dolci",
    note: "Qualcosa di buono per chiudere il pasto insieme al caffè.",
    image: "/images/cucina-dolci.jpg",
    alt: "Tiramisù servito su piatto in ceramica",
  },
];

export const editorialDetails: EditorialDetail[] = [
  {
    id: "dettaglio-1",
    caption: "Preparazioni fatte con calma.",
    image: "/images/piatti-pasta-artigianale.jpg",
    alt: "Dettaglio ravvicinato di pasta artigianale",
  },
  {
    id: "dettaglio-2",
    caption: "Erbe, olio e sapori mediterranei.",
    image: "/images/piatti-ingredienti-stagione.jpg",
    alt: "Ingredienti mediterranei, erbe fresche e olio d'oliva",
  },
  {
    id: "dettaglio-3",
    caption: "Piatti pensati per essere condivisi.",
    image: "/images/piatti-impiattamento-dettaglio.jpg",
    alt: "Dettaglio di impiattamento di un piatto mediterraneo",
  },
];

export const atmospherePhotos = {
  primary: {
    image: "/images/atmosfera-calici-luce.jpg",
    alt: "Calici di vino su tavolo in legno in luce calda",
  },
  secondary: {
    image: "/images/atmosfera-dettaglio-tavolo.jpg",
    alt: "Tavolo apparecchiato con candela, caraffa e tovagliolo in lino",
  },
  tertiary: {
    image: "/images/atmosfera-convivialita.jpg",
    alt: "Piatti e vino condivisi su un tavolo da bistrot",
  },
};

export const galleryPhotos: GalleryPhoto[] = [
  {
    id: "gal-1",
    image: "/images/gallery-pane-olio.jpg",
    alt: "Pane rustico appena sfornato",
    caption: "Pane in tavola",
    span: "large",
  },
  {
    id: "gal-2",
    image: "/images/gallery-vino-rosso.jpg",
    alt: "Calici di vino rosso a cena",
    caption: "Un calice per la serata",
    span: "tall",
  },
  {
    id: "gal-3",
    image: "/images/gallery-antipasto-stagionale.jpg",
    alt: "Fichi, formaggio e noci su piatto in gres",
    caption: "Abbinamenti di stagione",
    span: "standard",
  },
  {
    id: "gal-4",
    image: "/images/gallery-tavola-pomeriggio.jpg",
    alt: "Tavola apparecchiata in luce naturale",
    caption: "Prima del servizio",
    span: "wide",
  },
  {
    id: "gal-5",
    image: "/images/gallery-caffe-fine-pasto.jpg",
    alt: "Tazzina di caffè espresso italiano",
    caption: "Fine pasto",
    span: "standard",
  },
  {
    id: "gal-6",
    image: "/images/gallery-dettaglio-cucina.jpg",
    alt: "Risotto servito su piatto in ceramica",
    caption: "Dalla cucina",
    span: "standard",
  },
];
