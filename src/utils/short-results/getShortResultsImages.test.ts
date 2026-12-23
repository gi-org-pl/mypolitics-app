import { describe, expect, it } from "vitest";

import { getShortResultsImages } from "./getShortResultsImages";
import {
  fullShortResults,
  knowledgeShortResults,
  unmatchedShortResults,
} from "./shortResults.fixtures";

describe("getShortResultsImages", () => {
  it("lists everybody the card draws a mark of", () => {
    const images = getShortResultsImages(fullShortResults);

    for (const { axes, matches, traits, identity, position } of [
      fullShortResults,
    ]) {
      expect(images).toEqual(
        expect.arrayContaining([
          identity?.result,
          position?.horizontal.start.orientation,
          position?.vertical.end.orientation,
          axes[0].start.orientation,
          axes[0].end?.orientation,
          matches[0].orientation,
          traits[0],
        ]),
      );
    }
  });

  it("leaves out the slots that are empty", () => {
    expect(getShortResultsImages(knowledgeShortResults)).not.toContain(
      undefined,
    );
    expect(getShortResultsImages(unmatchedShortResults)).not.toContain(null);
  });
});
