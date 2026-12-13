import { readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

import { describe, expect, it } from "vitest";

import { readHeadingAnchors } from "../utils/legal/readHeadingAnchors";
import { LEGACY_LEGAL_ANCHORS, LEGAL_DOCUMENT_TEXT_ID } from "./legal";
import { PATHS } from "./paths";
import { LEGACY_QUERY_PARAMS, QUERY_PARAMS } from "./query-params";
import { LEGACY_PATH_REDIRECTS } from "./redirects";
import { INDEXABLE_PATHS, PRERENDER_PATHS } from "./seo";

// Everything in an address is English: path segments, query keys, values and
// anchors. The words below are the Polish ones that were in addresses, kept
// out of them; a new address that brings one in fails here. They stay only
// as the keys of the redirect tables, which must match the old addresses.
const POLISH_ADDRESS_WORDS = [
  "tworz",
  "tworcy",
  "organizacje",
  "nauczyciele",
  "rady",
  "mlodziezowe",
  "poradnik",
  "demokracja",
  "mlodych",
  "kategoria",
  "wynik",
  "temat",
  "dlugosc",
  "porownaj",
  "szukaj",
  "strona",
  "sortuj",
  "moje",
  "regulamin",
  "dane",
  "logowanie",
  "rejestracja",
  "konto",
  "wyniki",
  "ankieta",
  "pytania",
  "edytor",
  "pelna",
  "tresc",
  "cele",
  "przetwarzania",
  "danych",
  "uzytkownika",
  "pliki",
  "uzywane",
  "regulaminu",
  "postanowienia",
  "warunki",
  "zmiany",
  "kontakt",
  "prawa",
];

const NON_ENGLISH_LETTERS = /[ąćęłńóśźż]/i;

const words = (value: string) =>
  value
    .toLowerCase()
    .split(/[^a-ząćęłńóśźż0-9]+/)
    .filter(Boolean);

const isEnglish = (value: string) =>
  !NON_ENGLISH_LETTERS.test(value) &&
  !words(value).some((word) => POLISH_ADDRESS_WORDS.includes(word));

const PAGES_DIRECTORY = resolve(__dirname, "../pages");

// The path segments of the route files, as the file-based router reads them:
// dots separate the segments; `$` marks a parameter, which is data.
const routeSegments = readdirSync(PAGES_DIRECTORY)
  .filter((file) => /\.tsx?$/.test(file) && !/\.(test|spec)\./.test(file))
  .flatMap((file) =>
    file
      .replace(/\.tsx?$/, "")
      .split(".")
      .map((segment) => segment.replace(/_$/, "")),
  )
  .filter((segment) => !segment.startsWith("$") && !segment.startsWith("["));

describe("the addresses of the app", () => {
  it("have path segments in the route files in English", () => {
    expect(routeSegments.filter((segment) => !isEnglish(segment))).toEqual([]);
  });

  it("have static addresses in English", () => {
    const addresses = (Object.values(PATHS) as unknown[]).filter(
      (value): value is string =>
        typeof value === "string" && value.startsWith("/"),
    );

    expect(addresses.filter((address) => !isEnglish(address))).toEqual([]);
  });

  it("have indexable and prerendered addresses in English", () => {
    // A quiz slug is data and may be in any language.
    const pages = [...INDEXABLE_PATHS, ...PRERENDER_PATHS].filter(
      (address) => !address.startsWith("/quizzes/"),
    );

    expect(pages.filter((address) => !isEnglish(address))).toEqual([]);
  });

  it("have query keys in English", () => {
    expect(
      Object.values(QUERY_PARAMS).filter((key) => !isEnglish(key)),
    ).toEqual([]);
  });

  it("lead every old key and address to an English one", () => {
    const targets = [
      ...Object.values(LEGACY_QUERY_PARAMS),
      ...LEGACY_PATH_REDIRECTS.filter(({ keepQuery }) => keepQuery).map(
        ({ to }) => to,
      ),
    ];

    expect(targets.filter((target) => !isEnglish(target))).toEqual([]);
    expect(Object.keys(LEGACY_QUERY_PARAMS)).not.toContain(
      Object.values(QUERY_PARAMS).find((key) =>
        Object.keys(LEGACY_QUERY_PARAMS).includes(key),
      ),
    );
  });

  it("catches a Polish word", () => {
    expect(isEnglish("/tworz/nauczyciele")).toBe(false);
    expect(isEnglish("/create/teachers")).toBe(true);
    expect(isEnglish("zażółć")).toBe(false);
  });
});

const LEGAL_DIRECTORY = resolve(__dirname, "../../content/legal");

const legalAnchors = readdirSync(LEGAL_DIRECTORY)
  .filter((file) => file.endsWith(".md"))
  .map(
    (file) =>
      readHeadingAnchors(
        readFileSync(resolve(LEGAL_DIRECTORY, file), "utf8").replace(
          /^---[\s\S]*?\n---\n/,
          "",
        ),
      ).anchors,
  );

describe("the anchors of the addresses", () => {
  it("are English in every legal document", () => {
    expect(legalAnchors.length).toBeGreaterThan(0);

    for (const anchors of legalAnchors) {
      expect(anchors.filter((anchor) => !isEnglish(anchor))).toEqual([]);
    }
  });

  it("are English for the full text of a document", () => {
    expect(isEnglish(LEGAL_DOCUMENT_TEXT_ID)).toBe(true);
  });

  it("lead every old Polish anchor to an anchor that exists", () => {
    const existing = new Set([LEGAL_DOCUMENT_TEXT_ID, ...legalAnchors.flat()]);

    for (const [old, current] of Object.entries(LEGACY_LEGAL_ANCHORS)) {
      expect(existing.has(current), `${old} leads to #${current}`).toBe(true);
    }
  });
});
