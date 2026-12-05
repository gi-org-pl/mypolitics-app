import type { LegalDocumentData } from "@/types/legal";

// A short document with every part of the layout: two sections, one of them
// with a part, a list, a table and a link.
export const LEGAL_DOCUMENT: LegalDocumentData = {
  title: "Polityka prywatności",
  description:
    "Polityka prywatności myPolitics: jakie dane zbieramy, po co i jakie masz prawa.",
  version: "1.1",
  lastUpdated: "2026-11-30",
  effectiveFrom: "2026-12-05",
  history: [
    { version: "1.1", date: "2026-11-30", note: "Dodano konta." },
    { version: "1.0", date: "2023-09-17", note: "Pierwsza wersja." },
  ],
  summary: [],
  html: [
    "<p>Wstęp dokumentu.</p>",
    '<h2 id="cele-przetwarzania-danych">Cele przetwarzania danych</h2>',
    "<ul><li>pierwszy cel</li><li>drugi cel</li></ul>",
    '<h3 id="szczegoly">Szczegóły</h3>',
    "<table><thead><tr><th>Cel</th><th>Przykład</th></tr></thead><tbody><tr><td>Konto</td><td>Logowanie</td></tr></tbody></table>",
    '<h2 id="uzywane-pliki-cookies">Używane pliki cookies</h2>',
    '<p>Napisz: <a href="mailto:biuro@mypolitics.pl">biuro@mypolitics.pl</a>.</p>',
  ].join("\n"),
  headings: [
    {
      id: "cele-przetwarzania-danych",
      text: "Cele przetwarzania danych",
      level: 2,
    },
    { id: "szczegoly", text: "Szczegóły", level: 3 },
    { id: "uzywane-pliki-cookies", text: "Używane pliki cookies", level: 2 },
  ],
};
