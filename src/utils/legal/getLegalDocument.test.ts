import { describe, expect, it } from "vitest";

import {
  CONSENT_POLICY_VERSION,
  CONSENT_STORAGE_KEY,
} from "@/constants/consent";
import { DEBUG_STORAGE_KEY } from "@/constants/debug";
import {
  DRAFT_STORE_DB_NAME,
  PUBLICATION_DB_NAME,
  UNSAVED_EDIT_STORAGE_KEY_PREFIX,
} from "@/constants/draft-store";
import { EDITOR_LOCAL_NOTICE_STORAGE_KEY } from "@/constants/editor";
import { MOTION_PAUSE_STORAGE_KEY } from "@/constants/motion";
import { PATHS } from "@/constants/paths";
import { RESEARCH_PROBE_HANDED_IN_STORAGE_KEY } from "@/constants/research-probe";
import {
  COMPARISON_STORAGE_KEY_PREFIX,
  OWN_RESULTS_STORAGE_KEY,
  STALE_CHUNK_RELOAD_STORAGE_KEY,
  STORAGE_PROBE_KEY,
  SWIPE_DEMO_SEEN_STORAGE_KEY,
  SWIPE_OFF_STORAGE_KEY,
  VIEW_VISIT_STORAGE_KEY_PREFIX,
} from "@/constants/storage";
import {
  REMEMBERED_DEMOGRAPHICS_STORAGE_KEY,
  SURVEY_HANDED_OVER_ANSWER_STORAGE_KEY,
  SURVEY_SESSION_STORAGE_KEY,
} from "@/constants/survey";
import type { LegalDocumentKind } from "@/types/legal";
import { SIGN_IN_RETURN_KEY } from "@/utils/auth/signInReturn";

import { getLegalDocument } from "./getLegalDocument";

const KINDS: LegalDocumentKind[] = ["terms", "privacy", "gdpr"];

// What the version 1.0 said of the previous service and is not true of this
// app: its cookies, its trackers, its hash, the old address of the office of
// data protection, and features this app does not have.
const UNTRUE_WORDS = [
  "mypolitics-jwt",
  "myp-respondent",
  "Facebook Pixel",
  "BCrypt",
  "Stawki",
  "Usuń konto",
  "ormularz kontaktow",
  "Komentowania",
  "generacjainnowacja.pl",
];

// The privacy policy names each of these; a prefix goes without its colon.
const BROWSER_STORAGE_NAMES = [
  CONSENT_STORAGE_KEY,
  SURVEY_SESSION_STORAGE_KEY,
  REMEMBERED_DEMOGRAPHICS_STORAGE_KEY,
  SURVEY_HANDED_OVER_ANSWER_STORAGE_KEY,
  OWN_RESULTS_STORAGE_KEY,
  COMPARISON_STORAGE_KEY_PREFIX,
  RESEARCH_PROBE_HANDED_IN_STORAGE_KEY,
  SWIPE_OFF_STORAGE_KEY,
  SWIPE_DEMO_SEEN_STORAGE_KEY,
  MOTION_PAUSE_STORAGE_KEY,
  DRAFT_STORE_DB_NAME,
  PUBLICATION_DB_NAME,
  UNSAVED_EDIT_STORAGE_KEY_PREFIX,
  SIGN_IN_RETURN_KEY,
  VIEW_VISIT_STORAGE_KEY_PREFIX,
  EDITOR_LOCAL_NOTICE_STORAGE_KEY,
  STALE_CHUNK_RELOAD_STORAGE_KEY,
  STORAGE_PROBE_KEY,
  DEBUG_STORAGE_KEY,
].map((name) => name.replace(/:$/, ""));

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

    it("says nothing that was true only of the previous service", () => {
      for (const words of UNTRUE_WORDS) {
        expect(document.html).not.toContain(words);
      }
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
      expect(document.html).not.toMatch(/generacjainnowacja.pl/);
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

    it("names what the app keeps in the browser", () => {
      const { html } = getLegalDocument("privacy");

      for (const name of BROWSER_STORAGE_NAMES) expect(html).toContain(name);
    });

    it("has the version a cookie choice is made under", () => {
      expect(getLegalDocument("privacy").version).toBe(CONSENT_POLICY_VERSION);
    });
  });

  describe("given the page on how data is processed", () => {
    it("has the text of the privacy policy", () => {
      expect(getLegalDocument("gdpr").html).toBe(
        getLegalDocument("privacy").html,
      );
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
