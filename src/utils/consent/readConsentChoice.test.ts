import { describe, expect, it } from "vitest";

import {
  CONSENT_POLICY_VERSION,
  CONSENT_STORAGE_KEY,
} from "@/constants/consent";
import { createMemoryStorage } from "@/utils/storage/createMemoryStorage";

import { readConsentChoice } from "./readConsentChoice";
import { toAllCategories } from "./toAllCategories";

const NOW = Date.parse("2026-12-05T10:00:00.000Z");

const CHOICE = {
  version: CONSENT_POLICY_VERSION,
  decidedAt: "2026-11-01T10:00:00.000Z",
  categories: { ...toAllCategories(false), ga4: true },
};

const storageWith = (text: string) => {
  const storage = createMemoryStorage();

  storage.setItem(CONSENT_STORAGE_KEY, text);

  return storage;
};

describe("readConsentChoice()", () => {
  describe("given a stored choice that still holds", () => {
    it("returns it", () => {
      expect(
        readConsentChoice(storageWith(JSON.stringify(CHOICE)), NOW),
      ).toEqual(CHOICE);
    });
  });

  describe("given no choice, or one that no longer holds", () => {
    it.each([
      ["nothing stored", createMemoryStorage()],
      ["not JSON", storageWith("{")],
      ["another shape", storageWith(JSON.stringify({ ga4: true }))],
      [
        "another version",
        storageWith(JSON.stringify({ ...CHOICE, version: "0.9" })),
      ],
      [
        "older than twelve months",
        storageWith(
          JSON.stringify({ ...CHOICE, decidedAt: "2025-11-01T10:00:00.000Z" }),
        ),
      ],
    ])("returns nothing for %s", (_, storage) => {
      expect(readConsentChoice(storage, NOW)).toBeNull();
    });
  });

  describe("given no storage", () => {
    it("returns nothing", () => {
      expect(readConsentChoice(undefined, NOW)).toBeNull();
    });
  });
});
