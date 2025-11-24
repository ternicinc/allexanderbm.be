export type Subject = "Elektriciteit" | "Constructie";

export type Project = {
  id: string;
  titel: string;
  jaar: string;
  vak: Subject;
  korteBeschrijving: string;
  beschrijvingLang2: string;
  leerpunten: string[];
  links?: { label: string; href: string }[];
  images: { src: string; alt: string }[];
  details: string;
  pinned?: boolean;
  featured?: boolean;
  current?: boolean;
};

export const PROJECTEN: Project[] = [
  {
    id: "2025-startstop-prioriteit-stop",
    titel: "Startstop prioriteit stop, motorschakelingen.",
    jaar: "2025-2026",
    vak: "Elektriciteit",
    pinned: true,
    featured: false,
    current: false,
    korteBeschrijving: "Het tekenen, onderhouden en aansluiten van een prioriteit stop schakeling met motoren.",
    beschrijvingLang2: "We kunnen deze schakeling gebruiken zoals een normale start-stop schakeling, maar we geven de stop prioriteit. Dit wilt zeggen als we start en stop tegelijk indrukken, dat de stop prioriteit krijgt en de startknop niet meer werkt.",
    leerpunten: [
      "Tekenen van schakelingen in EPLAN",
      "Aansluiten van schakelingen in de praktijk",
      "Onderhouden van schakelingen in de praktijk",
      "Eenmalige aansluiting van een prioriteit stop schakeling met motoren.",
      "Verbeteren van de veiligheidsfactor van de schakeling.",
      "Testen en valideren van de schakeling."
    ],
    details: "Het tekenen, onderhouden en aansluiten van een prioriteit stop schakeling met motoren. Dit behoort samen met het nameten en valideren van de opdracht.",

    images: [],
    links: [
      { label: "EPLAN-schakeling", href: "/docs/2025-startstop-prioriteit-stop.pdf" },
      { label: "Project-Video", href: "ADD_LINK_HERE" },

    ]
  },
  {
    id: "2025-startstop-prioriteit-start",
    titel: "Startstop prioriteit start, motorschakelingen.",
    jaar: "2025-2026",
    vak: "Elektriciteit",
    korteBeschrijving: "Het tekenen, onderhouden en aansluiten van een prioriteit start schakeling met motoren.",
    beschrijvingLang2: "We kunnen deze schakeling gebruiken zoals een normale start-stop schakeling, maar we geven de start prioriteit. Dit wilt zeggin als we start en stop tegelijk indrukken, dat de start prioriteit krijgt en de stopknop niet meer werkt.",
    leerpunten: [
      "Tekenen van schakelingen in EPLAN",
      "Aansluiten van schakelingen in de praktijk",
      "Onderhouden van schakelingen in de praktijk",
      "Eenmalige aansluiting van een prioriteit start schakeling met motoren.",
      "Verbeteren van de veiligheidsfactor van de schakeling.",
      "Testen en valideren van de schakeling."
    ],
    details: "Het tekenen, onderhouden en aansluiten van een prioriteit start schakeling met motoren. Dit behoort samen met het nameten en valideren van de opdracht.",
    images: [],
    links: [
      { label: "EPLAN-schakeling", href: "/docs/2025-startstop-prioriteit-stop.pdf" },
      { label: "Project-Video", href: "ADD_LINK_HERE" },

    ]
  },
];

