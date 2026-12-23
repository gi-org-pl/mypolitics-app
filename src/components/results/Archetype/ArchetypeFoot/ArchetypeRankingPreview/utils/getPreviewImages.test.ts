import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";

import type { ArchetypeEntry } from "../../../Archetype.types";
import { PREVIEW_IMAGES } from "../ArchetypeRankingPreview.constants";
import { getPreviewImages } from "./getPreviewImages";

const archetype = (id: string, imageUrl?: string): ArchetypeEntry => ({
  orientation: createOrientation(id, id, { imageUrl }),
});

const getUrls = (ranking: ArchetypeEntry[], failedUrls?: string[]) =>
  getPreviewImages(ranking, failedUrls).map(({ imageUrl }) => imageUrl);

describe("getPreviewImages()", () => {
  it("returns the images of the first archetypes, in the given order", () => {
    expect(getUrls([archetype("a", "a.png"), archetype("b", "b.png")])).toEqual(
      ["a.png", "b.png"],
    );
  });

  it("returns no more images than the preview holds", () => {
    const images = getUrls(
      ["a", "b", "c", "d", "e"].map((id) => archetype(id, `${id}.png`)),
    );

    expect(PREVIEW_IMAGES).toBe(3);
    expect(images).toEqual(["a.png", "b.png", "c.png"]);
  });

  it("skips archetypes without an image and takes the next ones", () => {
    expect(
      getUrls([
        archetype("a"),
        archetype("b", "b.png"),
        archetype("c", "   "),
        archetype("d", "d.png"),
        archetype("e", "e.png"),
        archetype("f", "f.png"),
      ]),
    ).toEqual(["b.png", "d.png", "e.png"]);
  });

  it("skips an archetype without an orientation or with a non-text image", () => {
    expect(
      getUrls([
        { match: 30 } as unknown as ArchetypeEntry,
        archetype("b", 5 as unknown as string),
        archetype("c", " c.png "),
      ]),
    ).toEqual(["c.png"]);
  });

  it("returns no images for an empty ranking", () => {
    expect(getUrls([])).toEqual([]);
  });

  describe("given archetypes with an avatar", () => {
    const statue: ArchetypeEntry = {
      orientation: createOrientation("statue", "Wolność", {
        avatar: { kind: "emoji", emoji: "🗽" },
      }),
    };

    it("counts the avatar as an image", () => {
      expect(
        getPreviewImages([
          statue,
          ...["a", "b", "c"].map((id) => archetype(id, `${id}.png`)),
        ]).map(({ id }) => id),
      ).toEqual(["statue", "a", "b"]);
    });

    it("keeps it when the address of its image failed to load", () => {
      const withImage: ArchetypeEntry = {
        orientation: { ...statue.orientation, imageUrl: "a.png" },
      };

      expect(getPreviewImages([withImage], ["a.png"])).toHaveLength(1);
    });
  });

  describe("given addresses that failed to load", () => {
    const ranking = ["a", "b", "c", "d", "e"].map((id) =>
      archetype(id, `${id}.png`),
    );

    it("skips them before the preview is cut, so the next images take their place", () => {
      expect(getUrls(ranking, ["b.png"])).toEqual(["a.png", "c.png", "d.png"]);
      expect(getUrls(ranking, ["a.png", "c.png"])).toEqual([
        "b.png",
        "d.png",
        "e.png",
      ]);
    });

    it("returns fewer images when not enough are left", () => {
      expect(getUrls(ranking, ["a.png", "b.png", "d.png"])).toEqual([
        "c.png",
        "e.png",
      ]);
      expect(
        getUrls(
          ranking,
          ranking.map(({ orientation }) => orientation.imageUrl as string),
        ),
      ).toEqual([]);
    });

    it("skips every entry that uses a failed address", () => {
      expect(
        getUrls(
          [archetype("a", "same.png"), archetype("b", "same.png"), ...ranking],
          ["same.png"],
        ),
      ).toEqual(["a.png", "b.png", "c.png"]);
    });

    it("compares the address as it is drawn, without the surrounding whitespace", () => {
      expect(
        getUrls(
          [archetype("a", " a.png "), archetype("b", "b.png")],
          ["a.png"],
        ),
      ).toEqual(["b.png"]);
    });

    it("ignores a failed address the ranking does not have", () => {
      expect(getUrls(ranking, ["z.png"])).toEqual(["a.png", "b.png", "c.png"]);
    });
  });
});
