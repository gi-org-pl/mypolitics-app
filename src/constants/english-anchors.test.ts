import { readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

import { describe, expect, it } from "vitest";

import { readFrontMatter } from "../utils/legal/readFrontMatter";
import { readHeadingAnchors } from "../utils/legal/readHeadingAnchors";
import { LEGACY_LEGAL_ANCHORS, LEGAL_DOCUMENT_TEXT_ID } from "./legal";

// Everything in an address is English, anchors included. The words are the
// Polish ones the anchors of the legal documents were made of; a new anchor
// that brings one in fails here. The diacritics check catches the rest.
const POLISH_ANCHOR_WORDS = [
  "pelna",
  "tresc",
  "cele",
  "przetwarzania",
  "danych",
  "dane",
  "prawa",
  "uzytkownika",
  "pliki",
  "uzywane",
  "regulaminu",
  "postanowienia",
  "warunki",
  "zmiany",
  "kontakt",
];

const isEnglish = (anchor: string) =>
  /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(anchor) &&
  !anchor.split("-").some((word) => POLISH_ANCHOR_WORDS.includes(word));

const LEGAL_DIRECTORY = resolve(__dirname, "../../content/legal");

const documents = readdirSync(LEGAL_DIRECTORY)
  .filter((file) => file.endsWith(".md"))
  .map((file) => {
    const { body } = readFrontMatter(
      readFileSync(resolve(LEGAL_DIRECTORY, file), "utf8"),
    );

    return { file, anchors: readHeadingAnchors(body).anchors };
  });

describe("the anchors of the addresses", () => {
  it("are English in every legal document", () => {
    expect(documents.length).toBeGreaterThan(0);

    for (const { anchors } of documents) {
      expect(anchors.filter((anchor) => !isEnglish(anchor))).toEqual([]);
    }
  });

  it("are English for the full text of a document", () => {
    expect(isEnglish(LEGAL_DOCUMENT_TEXT_ID)).toBe(true);
  });

  it("lead every old Polish anchor to an anchor that exists", () => {
    const existing = new Set([
      LEGAL_DOCUMENT_TEXT_ID,
      ...documents.flatMap(({ anchors }) => anchors),
    ]);

    for (const [old, current] of Object.entries(LEGACY_LEGAL_ANCHORS)) {
      expect(existing.has(current), `${old} leads to #${current}`).toBe(true);
    }
  });

  it("catch a Polish word", () => {
    expect(isEnglish("prawa-uzytkownika")).toBe(false);
    expect(isEnglish("user-rights")).toBe(true);
    expect(isEnglish("użytkownik")).toBe(false);
  });
});
