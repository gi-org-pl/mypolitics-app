import { describe, expect, it } from "vitest";
import { toDrawnPerson } from "@/utils/comparison/people/toDrawnPerson";
import { toDrawnTaker } from "@/utils/comparison/people/toDrawnTaker";
import {
  friendComparison,
  groupComparison,
  identityOrientationComparison,
  identityTaker,
  linkedComparison,
  moduleTaker,
  orientationComparison,
} from "../../../ResultsComparison.fixtures";
import type { ComparingState } from "../../../ResultsComparison.types";
import { getClosestPeople } from "./getClosestPeople";

const toPeople = (comparison: ComparingState) => [
  toDrawnTaker("Ty", comparison.taker),
  ...(comparison.friends.length > 0
    ? comparison.friends.map(toDrawnPerson)
    : [toDrawnPerson(comparison.other)]),
];

const toNamed = (
  taker: typeof moduleTaker,
  comparison: ComparingState,
  resolved = taker.resolved,
) =>
  getClosestPeople(
    taker.survey,
    resolved,
    comparison,
    toPeople(comparison),
  )?.map(({ person, entry }) => [
    person.name,
    entry?.orientation.id,
    entry?.value,
  ]);

describe("getClosestPeople()", () => {
  describe("given a friend", () => {
    it("names what the header of each names, the taker first", () => {
      expect(toNamed(moduleTaker, friendComparison)).toEqual([
        ["Ty", "socialist", 100],
        ["Znajomy", "liberal", 60],
      ]);
    });
  });

  describe("given a group", () => {
    it("names every friend, in their order", () => {
      expect(toNamed(moduleTaker, groupComparison)).toEqual([
        ["Ty", "socialist", 100],
        ["Znajomy A", "liberal", 60],
        ["Znajomy B", "socialist", 100],
      ]);
    });
  });

  describe("given a link opened by someone who is not in it", () => {
    it("names the result of the page as its person, not as Ty", () => {
      expect(
        toNamed(moduleTaker, linkedComparison)?.map(([name]) => name),
      ).toEqual(["Znajomy A", "Znajomy B", "Znajomy C"]);
    });
  });

  describe("given an orientation placed by its answers", () => {
    it("names the result its answers reach, in whole percent", () => {
      const named = toNamed(identityTaker, identityOrientationComparison);

      expect(named).toHaveLength(2);
      expect(named?.[1][2]).toBe(79);
    });
  });

  describe("given an orientation that answered too little of the quiz", () => {
    it("leaves it out, and with the taker alone left there is no module", () => {
      expect(toNamed(moduleTaker, orientationComparison)).toBeUndefined();
    });
  });

  describe("given a header that names no orientation below a partial match", () => {
    it("keeps the person, with no entry", () => {
      const header = moduleTaker.resolved.header;
      const resolved = {
        ...moduleTaker.resolved,
        header: header && {
          ...header,
          confidence: 20,
          lowMatch: "no_match" as const,
        },
      };

      expect(toNamed(moduleTaker, friendComparison, resolved)?.[0]).toEqual([
        "Ty",
        undefined,
        undefined,
      ]);
    });
  });

  describe("given a quiz with no header", () => {
    it("names nothing, for anyone", () => {
      expect(
        toNamed(moduleTaker, friendComparison, {
          ...moduleTaker.resolved,
          header: undefined,
        }),
      ).toBeUndefined();
    });
  });
});
