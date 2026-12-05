import { describe, expect, it } from "vitest";

import { choices } from "../OrientationSwitch.fixtures";
import { getSwitchChoices } from "./getSwitchChoices";

const ids = (list: { orientation: { id: string } }[]) =>
  list.map(({ orientation }) => orientation.id);

describe("getSwitchChoices()", () => {
  describe("given the orientation compared now", () => {
    it("offers the three closest others of its type", () => {
      const switchChoices = getSwitchChoices(choices, "liberal");

      expect(switchChoices?.current.orientation.id).toBe("liberal");
      expect(ids(switchChoices?.others ?? [])).toEqual([
        "green",
        "anarchist",
        "socialist",
      ]);
    });
  });

  describe("given an orientation that is not among the choices", () => {
    it("offers nothing", () => {
      expect(getSwitchChoices(choices, "unknown")).toBeUndefined();
    });
  });
});
