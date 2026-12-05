import { describe, expect, it } from "vitest";

import { parseLegalDocument } from "./parseLegalDocument";

const FRONT_MATTER = [
  "---",
  "title: Polityka prywatności",
  "description: Polityka prywatności myPolitics: jakie dane zbieramy i jakie masz prawa.",
  'version: "1.0"',
  "lastUpdated: 2023-09-17",
  "history: 1.0 | 2023-09-17 | Pierwsza wersja",
  "---",
];

const parse = (...body: string[]) =>
  parseLegalDocument([...FRONT_MATTER, ...body].join("\n"));

describe("parseLegalDocument()", () => {
  describe("given front matter and a Markdown body", () => {
    const document = parse(
      "Wstęp z *kursywą*.",
      "",
      "## Cele przetwarzania danych",
      "",
      "- pierwszy",
      "- drugi",
      "",
      "### Szczegóły & wyjątki",
      "",
      "| Cel | Przykład |",
      "| --- | --- |",
      "| Konto | Logowanie |",
    );

    it("returns the fields of the front matter", () => {
      expect(document).toMatchObject({
        title: "Polityka prywatności",
        description:
          "Polityka prywatności myPolitics: jakie dane zbieramy i jakie masz prawa.",
        version: "1.0",
        lastUpdated: "2023-09-17",
        history: [
          { version: "1.0", date: "2023-09-17", note: "Pierwsza wersja" },
        ],
      });
      expect(document).not.toHaveProperty("effectiveFrom");
    });

    it("renders the body as HTML, tables included", () => {
      expect(document.html).toContain("<p>Wstęp z <em>kursywą</em>.</p>");
      expect(document.html).toContain("<li>pierwszy</li>");
      expect(document.html).toContain("<th>Cel</th>");
      expect(document.html).toContain("<td>Logowanie</td>");
    });

    it("gives every heading an anchor made from its text", () => {
      expect(document.html).toContain(
        '<h2 id="cele-przetwarzania-danych">Cele przetwarzania danych</h2>',
      );
      expect(document.html).toContain(
        '<h3 id="szczegoly-wyjatki">Szczegóły &amp; wyjątki</h3>',
      );
    });

    it("lists the headings in order, as plain text with their level", () => {
      expect(document.headings).toEqual([
        {
          id: "cele-przetwarzania-danych",
          text: "Cele przetwarzania danych",
          level: 2,
        },
        { id: "szczegoly-wyjatki", text: "Szczegóły & wyjątki", level: 3 },
      ]);
    });
  });

  describe("given two headings with the same text", () => {
    it("gives the second one its own anchor", () => {
      const document = parse("## Kontakt", "", "## Kontakt");

      expect(document.headings.map((heading) => heading.id)).toEqual([
        "kontakt",
        "kontakt-2",
      ]);
    });
  });

  describe("given a heading with inline markup", () => {
    it("keeps the markup in the body and drops it from the list", () => {
      const document = parse("## Kim jest *myPolitics*?");

      expect(document.html).toContain(
        '<h2 id="kim-jest-mypolitics">Kim jest <em>myPolitics</em>?</h2>',
      );
      expect(document.headings[0].text).toBe("Kim jest myPolitics?");
    });
  });

  describe("given links and an e-mail address in the text", () => {
    it("keeps the links and links the address", () => {
      const document = parse(
        "Zobacz [politykę](/privacy) lub napisz: biuro@mypolitics.pl",
      );

      expect(document.html).toContain('<a href="/privacy">politykę</a>');
      expect(document.html).toContain(
        '<a href="mailto:biuro@mypolitics.pl">biuro@mypolitics.pl</a>',
      );
    });
  });

  describe("given a summary", () => {
    const summary = (section: string) => [
      "---",
      "title: Polityka prywatności",
      "description: Polityka prywatności myPolitics: jakie dane zbieramy i jakie masz prawa.",
      'version: "1.0"',
      "lastUpdated: 2023-09-17",
      "history: 1.0 | 2023-09-17 | Pierwsza wersja",
      "summary: data | Dane | Jakie dane. | cele",
      "summary: purpose | Cel | Po co. | cele",
      "summary: rights | Prawa | Jakie prawa. | prawa",
      `summary: contact | Kontakt | Napisz. | ${section}`,
      "---",
      "## Cele",
      "",
      "## Prawa",
    ];

    it("keeps its points when every one leads to a heading", () => {
      expect(
        parseLegalDocument(summary("prawa").join("\n")).summary.map(
          (item) => item.section,
        ),
      ).toEqual(["cele", "cele", "prawa", "prawa"]);
    });

    it("throws when a point leads to a heading the body does not have", () => {
      expect(() => parseLegalDocument(summary("kontakt").join("\n"))).toThrow(
        /Kontakt.*#kontakt/,
      );
    });
  });

  describe("given a first-level heading in the body", () => {
    it("throws, because the title of the page is the only one", () => {
      expect(() => parse("# Drugi tytuł")).toThrow(/second heading level/);
    });
  });

  describe("given front matter that does not validate", () => {
    it("throws", () => {
      expect(() =>
        parseLegalDocument("---\ntitle: Bez wersji\n---\nTekst"),
      ).toThrow();
    });
  });
});
