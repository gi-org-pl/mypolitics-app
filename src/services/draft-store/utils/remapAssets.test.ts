import { describe, expect, it } from "vitest";

import { createTestDraft } from "@/utils/quiz-draft/quizDraft.fixtures";

import { remapAssets } from "./remapAssets";

const OLD = "00000000-0000-4000-8000-0000000000ab";
const GONE = "00000000-0000-4000-8000-0000000000ac";
const REMOTE = "00000000-0000-4000-8000-0000000000ad";
const NEW = "00000000-0000-4000-8000-0000000000ba";

const draftWith = () => {
  const draft = createTestDraft();

  draft.assets = [
    { id: OLD, mime: "image/png", width: 1, height: 1, uri: "local:a" },
    { id: GONE, mime: "image/png", width: 1, height: 1, uri: "local:b" },
    {
      id: REMOTE,
      mime: "image/png",
      width: 1,
      height: 1,
      uri: "https://example.org/a.png",
    },
  ];
  draft.config = [
    { key: "image.banner", value: OLD },
    { key: "image.logo", value: GONE },
    { key: "algorithm", value: "default" },
  ];

  return draft;
};

describe("remapAssets()", () => {
  describe("given new assets for some local ones", () => {
    it("renames them and the settings that name them, and drops the others", () => {
      const draft = remapAssets(
        draftWith(),
        new Map([[OLD, { id: NEW, uri: `local:${NEW}` }]]),
      );

      expect(draft.assets.map(({ id, uri }) => [id, uri])).toEqual([
        [NEW, `local:${NEW}`],
        [REMOTE, "https://example.org/a.png"],
      ]);
      expect(draft.config).toEqual([
        { key: "image.banner", value: NEW },
        { key: "algorithm", value: "default" },
      ]);
    });
  });

  describe("given an image setting that names an asset the draft does not list", () => {
    it("leaves it as it is", () => {
      const draft = {
        ...createTestDraft(),
        config: [{ key: "image.logo", value: "x" }],
      };

      expect(remapAssets(draft, new Map()).config).toEqual([
        { key: "image.logo", value: "x" },
      ]);
    });
  });
});
