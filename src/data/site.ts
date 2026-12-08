/**
 * Configurazione centralizzata dei contenuti di Localino Bistrot.
 *
 * NOTA PER LA PUBBLICAZIONE:
 * - Verificare il numero di telefono con il titolare prima del go-live.
 * - Inserire gli orari ufficiali in `openingHours` una volta confermati.
 * - Inserire il link al menù ufficiale in `menuUrl` quando disponibile.
 * - Sostituire le fotografie editoriali provvisorie in `public/images/` con
 *   scatti originali autorizzati del locale e dei piatti.
 */

export interface OpeningHour {
  days: string;
  hours: string;
}

export interface CuisineCategory {
  id: string;
  number: string;
  title: string;
  note: string;
  image: string;
  alt: string;
}

export interface EditorialDetail {
  id: string;
  caption: string;
  tag: string;
  image: string;
  alt: string;
  aspect: "wide" | "tall" | "square";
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
  tagline: "Bistrot nel cuore di Ferrara",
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
    // Eventuale URL ufficiale di prenotazione esterna (es. TheFork / piattaforma dedicata).
    bookingUrl: null as string | null,
  },
  social: {
    instagramHandle: "@localinobistrot.fe",
    instagramUrl: "https://www.instagram.com/localinobistrot.fe/",
  },
  // Collegamento al menù ufficiale (PDF o pagina dedicata) — da inserire appena fornito dal titolare.
  menuUrl: null as string | null,

  // Orari ufficiali — attivare solo dopo verifica diretta con il titolare.
  // Esempio:
  // openingHours: [
  //   { days: "Martedì – Giovedì", hours: "18:00 – 23:30" },
  // ] as OpeningHour[] | null,
  openingHours: null as OpeningHour[] | null,

  // Pagine legali — lasciare null finché non esistono gli URL ufficiali.
  legal: {
    privacyPolicyUrl: null as string | null,
    cookiePolicyUrl: null as string | null,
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
    number: "01",
    title: "Primi piatti",
    note: "Pasta e ricette della tradizione emiliana e italiana, preparate con attenzione e ritmo di stagione.",
    image: "/images/cucina-primi-piatti.jpg",
    alt: "Primo piatto di pasta fresca artigianale servito su ceramica chiara",
  },
  {
    id: "specialita",
    number: "02",
    title: "Specialità della cucina",
    note: "Proposte del giorno, abbinamenti ricercati e interpretazioni personali pensate per la condivisione.",
    image: "/images/cucina-specialita.jpg",
    alt: "Antipasto mediterraneo con burrata e crema verde impiattato con cura",
  },
  {
    id: "secondi",
    number: "03",
    title: "Secondi e proposte di carne",
    note: "Cotture curate, sapori pieni e contorni essenziali che lasciano spazio alla materia prima.",
    image: "/images/cucina-secondi-carne.jpg",
    alt: "Secondo piatto di carne con fondo bruno e contorni di stagione",
  },
  {
    id: "dolci",
    number: "04",
    title: "Dolci",
    note: "Un finale misurato e goloso per accompagnare il caffè e prolungare il piacere della tavola.",
    image: "/images/cucina-dolci.jpg",
    alt: "Tiramisù artigianale impiattato con mandorle tostate e menta fresca",
  },
];

export const editorialDetails: EditorialDetail[] = [
  {
    id: "dettaglio-1",
    tag: "Materia & Gesto",
    caption: "Il ritmo della cucina fatto di piccoli gesti, cotture lente e semplicità ben eseguita.",
    image: "/images/piatti-pasta-artigianale.jpg",
    alt: "Dettaglio ravvicinato di pasta artigianale in luce calda naturale",
    aspect: "wide",
  },
  {
    id: "dettaglio-2",
    tag: "Stagione",
    caption: "Colori caldi, profumi mediterranei e abbinamenti che rispettano il gusto di ogni ingrediente.",
    image: "/images/piatti-ingredienti-stagione.jpg",
    alt: "Ingredienti freschi mediterranei, erbe aromatiche e olio extravergine",
    aspect: "tall",
  },
  {
    id: "dettaglio-3",
    tag: "Impiattamento",
    caption: "Ogni portata nasce per essere condivisa senza fretta, con naturalezza ed equilibrio.",
    image: "/images/piatti-impiattamento-dettaglio.jpg",
    alt: "Dettaglio ravvicinato di un piatto della tradizione mediterranea impiattato",
    aspect: "square",
  },
];

export const atmospherePhotos = {
  primary: {
    image: "/images/atmosfera-calici-luce.jpg",
    alt: "Calici di vino in luce calda su tavolo da bistrot in legno",
    caption: "Luce morbida, calici e conversazioni che scorrono lente.",
  },
  secondary: {
    image: "/images/atmosfera-dettaglio-tavolo.jpg",
    alt: "Angolo di tavola apparecchiata con candela, caraffa e tovagliolo in lino",
    caption: "Uno spazio raccolto, curato nei materiali e nei dettagli.",
  },
  tertiary: {
    image: "/images/atmosfera-convivialita.jpg",
    alt: "Piatti condivisi e calici di vino su tavolo conviviale",
    caption: "Il piacere di sentirsi accolti, come a casa.",
  },
};

export const galleryPhotos: GalleryPhoto[] = [
  {
    id: "gal-1",
    image: "/images/gallery-pane-olio.jpg",
    alt: "Pane artigianale rustico appena sfornato per la tavola",
    caption: "Pane artigianale e il primo gesto di accoglienza.",
    span: "large",
  },
  {
    id: "gal-2",
    image: "/images/gallery-vino-rosso.jpg",
    alt: "Calici di vino rosso in atmosfera calda da cena",
    caption: "Calici scelti per accompagnare la serata.",
    span: "tall",
  },
  {
    id: "gal-3",
    image: "/images/gallery-antipasto-stagionale.jpg",
    alt: "Antipasto stagionale con fichi, formaggio, miele e noci su piatto in gres",
    caption: "Equilibrio di sapori e luce naturale.",
    span: "standard",
  },
  {
    id: "gal-4",
    image: "/images/gallery-tavola-pomeriggio.jpg",
    alt: "Tavola apparecchiata con luce naturale del pomeriggio",
    caption: "Dettagli di sala prima del servizio.",
    span: "wide",
  },
  {
    id: "gal-5",
    image: "/images/gallery-caffe-fine-pasto.jpg",
    alt: "Tazzina di caffè espresso italiano per il fine pasto",
    caption: "Il tempo lento del fine pasto.",
    span: "standard",
  },
  {
    id: "gal-6",
    image: "/images/gallery-dettaglio-cucina.jpg",
    alt: "Piatto di pasta con salsa al pomodoro fresco appena preparato",
    caption: "Cura e attenzione dietro ogni portata.",
    span: "standard",
  },
];
