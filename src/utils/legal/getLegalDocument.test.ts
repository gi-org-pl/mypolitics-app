import { describe, expect, it } from "vitest";

import { PATHS } from "@/constants/paths";
import type { LegalDocumentKind } from "@/types/legal";

import { getLegalDocument } from "./getLegalDocument";
import {
  LEGACY_DOCUMENT_HTML,
  OWNER_TEXT_EDITS,
} from "./getLegalDocument.fixtures";

const KINDS: LegalDocumentKind[] = ["terms", "privacy", "gdpr"];

// The block elements and line breaks of HTML separate words, but add no text
// of their own: a space goes in front of each before the text is read.
const BLOCK_BOUNDARY =
  /<(br|\/?(p|li|ul|ol|h\d|table|thead|tbody|tr|td|th|figure))\b[^>]*>/g;

const toWords = (html: string): string[] => {
  const text =
    new DOMParser().parseFromString(
      html.replace(BLOCK_BOUNDARY, " $&"),
      "text/html",
    ).body.textContent ?? "";

  return text.split(/[\s ]+/).filter(Boolean);
};

const toHrefs = (html: string): string[] =>
  [...new DOMParser().parseFromString(html, "text/html").links].map(
    (link) => link.getAttribute("href") ?? "",
  );

describe("getLegalDocument()", () => {
  describe.each(KINDS)("given the %s document", (kind) => {
    const document = getLegalDocument(kind);

    it("has a title, a version and the date of its last change", () => {
      expect(document.title).not.toBe("");
      expect(document.version).not.toBe("");
      expect(document.lastUpdated).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(document.history.map((entry) => entry.version)).toContain(
        document.version,
      );
    });

    it("has the same words, in the same order, as the text of the legacy CMS, with the owner's edits", () => {
      const edited = OWNER_TEXT_EDITS.reduce<string>(
        (html, [from, to]) => html.replaceAll(from, to),
        LEGACY_DOCUMENT_HTML[kind],
      );

      expect(toWords(document.html)).toEqual(toWords(edited));
    });

    it("has the address of the foundation from gi.org.pl and no stray year", () => {
      expect(document.html).toContain("ul. Twarda 18, 00-105 Warszawa");
      expect(document.html).not.toContain("Woronicza");
      expect(document.html).not.toContain("Innowacja, 2023");
    });

    it("gives every heading a unique anchor that exists in the body", () => {
      const ids = document.headings.map((heading) => heading.id);

      expect(ids.length).toBeGreaterThan(0);
      expect(new Set(ids).size).toBe(ids.length);

      for (const id of ids) {
        expect(document.html).toContain(` id="${id}"`);
      }
    });

    it("has a summary of four to six points, each leading to a section", () => {
      const ids = document.headings.map((heading) => heading.id);

      expect(document.summary.length).toBeGreaterThanOrEqual(4);
      expect(document.summary.length).toBeLessThanOrEqual(6);

      for (const item of document.summary) {
        expect(ids).toContain(item.section);
      }
    });

    it("leaves the first heading level to the title of the page", () => {
      expect(document.html).not.toMatch(/<h1\b/);
    });

    it("mentions no domain that no longer resolves", () => {
      expect(document.html).not.toMatch(/generacjainnowacja.pl|mypolitics.eu/);
    });

    it("links inside the app only to pages the app has", () => {
      const paths: unknown[] = Object.values(PATHS);

      for (const href of toHrefs(document.html)) {
        if (href.startsWith("/")) expect(paths).toContain(href);
        else expect(href).toMatch(/^(https?:|mailto:)/);
      }
    });
  });

  describe("given the terms", () => {
    it("lists the eight numbered sections as headings", () => {
      expect(getLegalDocument("terms").headings.map((h) => h.text)).toEqual([
        "I. Pojęcia ogólne",
        "II. Postanowienia ogólne",
        "III. Warunki używania Serwisu",
        "IV. Warunki komunikacji i świadczenia pozostałych usług w Serwisie",
        "V. Gromadzenie danych o Usługobiorcach",
        "VI. Prawa autorskie",
        "VII. Zmiany Regulaminu",
        "VIII. Postanowienia końcowe",
      ]);
    });
  });

  describe("given the privacy policy", () => {
    it("has the cookies section the consent banner links to", () => {
      expect(
        getLegalDocument("privacy").headings.map((heading) => heading.id),
      ).toContain("cookies-used");
    });
  });

  describe("given a language the document is not written in", () => {
    it("returns the document in the default language", () => {
      expect(getLegalDocument("terms", "en")).toBe(getLegalDocument("terms"));
    });
  });

  describe("given a kind of document that does not exist", () => {
    it("throws", () => {
      expect(() =>
        getLegalDocument("cookies" as unknown as LegalDocumentKind),
      ).toThrow(/cookies/);
    });
  });
});
