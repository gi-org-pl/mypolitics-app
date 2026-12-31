import type { FooterColumnContent } from "./Footer.types";

const createLinks = (prefix: string, labels: string[]) =>
  labels.map((label, index) => ({
    key: `${prefix}-${index}`,
    label: { id: `footer.fixture.${prefix}.${index}`, message: label },
    href: `/${prefix}/${index}`,
  }));

// Columns longer than any the site has: ten links under one heading, labels of
// two and three lines, a heading that wraps and a word that is long by itself.
export const LONG_COLUMNS: FooterColumnContent[] = [
  {
    key: "long",
    heading: { id: "footer.fixture.long", message: "Strony i materiały" },
    items: createLinks("long", [
      "Quizy",
      "Edukacja",
      "Stwórz quiz",
      "Jak liczymy wyniki",
      "Dane",
      "Słowniczek pojęć",
      "Scenariusze lekcji dla szkół ponadpodstawowych",
      "Materiały dla rad młodzieżowych",
      "Archiwum wyborów",
      "Porównanie programów komitetów wyborczych",
    ]),
  },
  {
    key: "words",
    heading: { id: "footer.fixture.words", message: "Dokumenty" },
    items: createLinks("words", [
      "Regulamin",
      "Odpowiedzialność",
      "Deklaracja dostępności",
    ]),
  },
  {
    key: "heading",
    heading: {
      id: "footer.fixture.heading",
      message: "Fundacja Generacja Innowacja",
    },
    items: createLinks("heading", ["O nas", "Kontakt", "Dla mediów"]),
  },
  {
    key: "short",
    heading: { id: "footer.fixture.short", message: "Ustawienia" },
    items: createLinks("short", ["Cookies"]),
  },
];
