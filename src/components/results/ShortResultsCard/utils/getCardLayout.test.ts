import { describe, expect, it } from "vitest";

import {
  fullShortResults,
  identityShortResults,
  knowledgeShortResults,
  manyAxesShortResults,
  minimalShortResults,
} from "@/utils/short-results/shortResults.fixtures";

import { getCardLayout } from "./getCardLayout";

describe("getCardLayout", () => {
  it("draws everything at its largest where there is one thing to say", () => {
    expect(getCardLayout(identityShortResults, "Quiz").identity).toBe("huge");
    expect(getCardLayout(minimalShortResults, "Quiz").zoom).toBe(2);
    expect(getCardLayout(knowledgeShortResults, "Quiz").zoom).toBeGreaterThan(
      1,
    );
  });

  it("draws everything at its smallest where it does not fit a square", () => {
    const smallest = { identity: "row", zoom: 1 };

    expect(getCardLayout(fullShortResults, "Quiz")).toEqual(smallest);
    expect(getCardLayout(manyAxesShortResults, "Quiz")).toEqual(smallest);
  });

  it("leaves room for the signs of the programmes that paid for the quiz", () => {
    const getIdentity = (programmes?: number) =>
      getCardLayout(identityShortResults, "Quiz", programmes).identity;

    expect(getIdentity(1)).toBe("huge");
    expect(getIdentity(2)).toBe("large");
  });

  it("keeps the compass at its one size", () => {
    const { identity, position } = fullShortResults;

    expect(
      getCardLayout(
        { identity, position, axes: [], matches: [], traits: [] },
        "Quiz",
      ),
    ).toMatchObject({ zoom: 1 });
  });
});
