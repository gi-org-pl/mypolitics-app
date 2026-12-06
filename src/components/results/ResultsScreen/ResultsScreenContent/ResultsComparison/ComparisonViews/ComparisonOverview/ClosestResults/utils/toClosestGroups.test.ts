import { describe, expect, it } from "vitest";

import { type DrawnPerson, PersonKind } from "@/types/comparison";
import { createOrientation } from "@/utils/vitest/createOrientation";

import { toClosestGroups } from "./toClosestGroups";

const person = (id: string): DrawnPerson => ({
  id,
  kind: id === "taker" ? PersonKind.Taker : PersonKind.Friend,
  name: id,
});
const green = createOrientation("green", "Zielony postępowiec");
const liberal = createOrientation("liberal", "Liberał");

describe("toClosestGroups()", () => {
  describe("given people closest to different orientations", () => {
    it("groups them by orientation, the largest group first, each with how close", () => {
      expect(
        toClosestGroups([
          {
            person: person("taker"),
            entry: { orientation: liberal, value: 70 },
          },
          { person: person("a"), entry: { orientation: green, value: 80 } },
          { person: person("b"), entry: { orientation: green, value: 60 } },
        ]),
      ).toEqual([
        {
          orientation: green,
          people: [
            { person: person("a"), value: 80 },
            { person: person("b"), value: 60 },
          ],
        },
        {
          orientation: liberal,
          people: [{ person: person("taker"), value: 70 }],
        },
      ]);
    });

    it("keeps groups of the same size in the order of their first person", () => {
      const groups = toClosestGroups([
        { person: person("taker"), entry: { orientation: liberal, value: 70 } },
        { person: person("a"), entry: { orientation: green, value: 80 } },
      ]);

      expect(groups.map(({ orientation }) => orientation?.id)).toEqual([
        "liberal",
        "green",
      ]);
    });
  });

  describe("given people whose header names no orientation", () => {
    it("puts them last, together, with no value", () => {
      expect(
        toClosestGroups([
          { person: person("taker") },
          { person: person("a"), entry: { orientation: green, value: 80 } },
          { person: person("b") },
        ]),
      ).toEqual([
        { orientation: green, people: [{ person: person("a"), value: 80 }] },
        { people: [{ person: person("taker") }, { person: person("b") }] },
      ]);
    });
  });

  describe("given nobody", () => {
    it("returns no group", () => {
      expect(toClosestGroups([])).toEqual([]);
    });
  });
});
