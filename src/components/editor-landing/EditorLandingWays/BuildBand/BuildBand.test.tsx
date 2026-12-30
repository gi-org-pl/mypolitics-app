import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { doNothing } from "@/utils/function/doNothing";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { BuildBand } from "./BuildBand";
import type { BuildBandProps } from "./BuildBand.types";

const ORIENTATIONS = [
  { id: "a", name: "Izabela", color: "#aa3355" },
  { id: "b", name: "Rzecki", color: "#3355aa" },
];

const renderBand = (props: Partial<BuildBandProps> = {}) =>
  renderWithI18n(
    <BuildBand
      slug="lalka"
      title="Kim jesteś?"
      orientations={ORIENTATIONS}
      count={0}
      isByHand
      onAdd={doNothing}
      {...props}
    />,
  );

const getButtons = () =>
  screen.queryAllByRole("button").map((button) => button.textContent);

describe("<BuildBand />", () => {
  describe("given a quiz made by hand", () => {
    it.each([
      [0, ["Tytuł"]],
      [1, ["Możliwe wyniki"]],
      [2, []],
    ])("with %i pieces offers %j", (count, names) => {
      renderBand({ count });

      expect(getButtons()).toEqual(names);
    });
  });

  describe("given a quiz made with an assistant", () => {
    it("has nothing to press", () => {
      renderBand({ isByHand: false });

      expect(getButtons()).toEqual([]);
    });
  });

  describe("given both pieces", () => {
    it("names the picture of every result for assistive technology", () => {
      renderBand({ count: 2 });

      expect(
        screen.getAllByRole("listitem").map((item) => item.textContent),
      ).toEqual(["Izabela", "Rzecki"]);
    });
  });
});
