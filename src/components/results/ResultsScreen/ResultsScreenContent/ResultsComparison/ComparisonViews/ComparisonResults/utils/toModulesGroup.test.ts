import { describe, expect, it } from "vitest";

import {
  friendComparison,
  groupComparison,
  moduleTaker,
} from "../../../ResultsComparison.fixtures";
import { toModulesGroup } from "./toModulesGroup";

describe("toModulesGroup()", () => {
  describe("given a group", () => {
    it("lays every friend over the modules, each resolved against the taker's leader", () => {
      const group = toModulesGroup(
        moduleTaker.survey,
        moduleTaker.resolved,
        groupComparison.friends,
      );

      expect(group?.map(({ orientation }) => orientation.name)).toEqual([
        "Znajomy A",
        "Znajomy B",
      ]);
      expect(group?.[0].modules).toEqual(groupComparison.modules);
    });
  });

  describe("given one friend", () => {
    it("is no group", () => {
      expect(
        toModulesGroup(
          moduleTaker.survey,
          moduleTaker.resolved,
          friendComparison.friends,
        ),
      ).toBeUndefined();
    });
  });
});
