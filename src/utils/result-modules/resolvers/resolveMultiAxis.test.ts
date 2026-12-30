import { describe, expect, it } from "vitest";

import type { ResultModule } from "@/types/results";
import { moduleQuizContext } from "@/utils/result-modules/resolveResult.fixtures";
import { createResultModule } from "@/utils/vitest/results/createResultModule";

import { resolveMultiAxis } from "./resolveMultiAxis";

const resolve = (overrides: Partial<ResultModule>) =>
  resolveMultiAxis(
    createResultModule("ideologies", "multi_axis", overrides),
    moduleQuizContext,
  );

describe("resolveMultiAxis()", () => {
  describe("given a record that groups its axes by category", () => {
    it("returns one group per category with the axes of that category, and the marker", () => {
      expect(
        resolve({
          axisIds: ["society-axis", "economy-axis"],
          config: { groupBy: "category", marker: 30 },
        }),
      ).toMatchObject({
        type: "multi_axis",
        groups: [
          {
            name: "Gospodarka",
            axes: [
              {
                id: "economy-axis",
                start: { orientation: { id: "left" }, value: 100 },
                end: { orientation: { id: "right" }, value: 0 },
              },
            ],
          },
          {
            name: "Społeczeństwo",
            axes: [
              {
                id: "society-axis",
                start: { orientation: { id: "progress" }, value: 100 },
                end: { orientation: { id: "tradition" }, value: 0 },
              },
            ],
          },
        ],
        marker: 30,
      });
    });
  });

  describe("given how the axes are read", () => {
    it.each([
      [{ axisScale: "separate" }, "separate"],
      [{ axisScale: "proportional" }, "proportional"],
      [{ axisScale: "halves" }, "proportional"],
      [{}, "proportional"],
    ])("returns %j as %s", (config, axisScale) => {
      expect(resolve({ axisIds: ["economy-axis"], config })?.axisScale).toBe(
        axisScale,
      );
    });
  });

  describe("given a record that does not group", () => {
    it("returns every axis as a group of its own, with no name", () => {
      const resolved = resolve({ axisIds: ["society-axis", "economy-axis"] });

      expect(resolved?.groups).toHaveLength(2);
      expect(resolved?.groups.map(({ name }) => name)).toEqual([
        undefined,
        undefined,
      ]);
      expect(
        resolved?.groups.map(({ axes }) => axes.map(({ id }) => id)),
      ).toEqual([["society-axis"], ["economy-axis"]]);
    });
  });

  describe("given an axis that lacks a side among the others", () => {
    it("leaves it out", () => {
      expect(
        resolve({ axisIds: ["one-sided", "economy-axis"] })?.groups.map(
          ({ axes }) => axes.map(({ id }) => id),
        ),
      ).toEqual([["economy-axis"]]);
    });
  });

  describe("given a record left with no axis that has both sides", () => {
    it("returns nothing", () => {
      expect(resolve({ axisIds: [] })).toBeUndefined();
      expect(resolve({ axisIds: ["one-sided"] })).toBeUndefined();
      expect(
        resolve({ axisIds: ["one-sided"], config: { groupBy: "category" } }),
      ).toBeUndefined();
    });
  });

  describe("given a record whose settings are left out or are not allowed", () => {
    it("does not group, and returns the default marker", () => {
      const axisIds = ["society-axis", "economy-axis"];
      const resolved = resolve({ axisIds });

      expect(resolved?.groups).toHaveLength(2);
      expect(resolved?.marker).toBe(50);
      expect(
        resolve({ axisIds, config: { groupBy: "axis", marker: -5 } }),
      ).toEqual(resolved);
    });
  });

  describe("given a record that holds a setting of another type", () => {
    it("does not read it", () => {
      const axisIds = ["society-axis", "economy-axis"];

      expect(
        resolve({
          axisIds,
          config: { selection: "linked_to_leader", visibleRows: 1 },
        }),
      ).toEqual(resolve({ axisIds }));
    });
  });
});
