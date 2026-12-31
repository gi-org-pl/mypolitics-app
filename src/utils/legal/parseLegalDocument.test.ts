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
      "## Cele przetwarzania danych {#purposes-of-processing}",
      "",
      "- pierwszy",
      "- drugi",
      "",
      "### Szczegóły & wyjątki {#details-and-exceptions}",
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
      expect(document.html).toContain('<th role="columnheader">Cel</th>');
      expect(document.html).toContain(">Logowanie</td>");
    });

    it("names the column of every value in a table", () => {
      const { html } = parse(
        '| Cel | *Dane* "i" czas |',
        "| --- | --- |",
        "| Konto | [Google](/privacy) |",
      );

      expect(html).toContain('<td role="cell" data-label="Cel">Konto</td>');
      expect(html).toContain(
        '<td role="cell" data-label="Dane &quot;i&quot; czas"><a href="/privacy">Google</a></td>',
      );
    });

    it("gives every heading the anchor written at its end", () => {
      expect(document.html).toContain(
        '<h2 id="purposes-of-processing">Cele przetwarzania danych</h2>',
      );
      expect(document.html).toContain(
        '<h3 id="details-and-exceptions">Szczegóły &amp; wyjątki</h3>',
      );
    });

    it("lists the headings in order, as plain text with their level", () => {
      expect(document.headings).toEqual([
        {
          id: "purposes-of-processing",
          text: "Cele przetwarzania danych",
          level: 2,
        },
        { id: "details-and-exceptions", text: "Szczegóły & wyjątki", level: 3 },
      ]);
    });
  });

  describe("given two headings with the same anchor", () => {
    it("stops the build", () => {
      expect(() =>
        parse("## Kontakt {#contact}", "", "## Kontakt {#contact}"),
      ).toThrow(/two headings/);
    });
  });

  describe("given a heading with inline markup", () => {
    it("keeps the markup in the body and drops it from the list", () => {
      const document = parse("## Kim jest *myPolitics*? {#who-is-mypolitics}");

      expect(document.html).toContain(
        '<h2 id="who-is-mypolitics">Kim jest <em>myPolitics</em>?</h2>',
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
      "summary: data | Dane | Jakie dane. | purposes",
      "summary: purpose | Cel | Po co. | purposes",
      "summary: rights | Prawa | Jakie prawa. | rights",
      `summary: contact | Kontakt | Napisz. | ${section}`,
      "---",
      "## Cele {#purposes}",
      "",
      "## Prawa {#rights}",
    ];

    it("keeps its points when every one leads to a heading", () => {
      expect(
        parseLegalDocument(summary("rights").join("\n")).summary.map(
          (item) => item.section,
        ),
      ).toEqual(["purposes", "purposes", "rights", "rights"]);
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
