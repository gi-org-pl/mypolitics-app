import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it } from "vitest";
import type {
  NolanOther,
  NolanQuadrants,
} from "@/components/results/NolanChart/NolanChart.types";
import type { NolanPosition } from "@/types/results";
import { getNolanPosition } from "@/utils/results/getNolanPosition";
import { createOrientation } from "@/utils/vitest/createOrientation";
import {
  type MapDescriptionInput,
  useMapDescription,
} from "./useMapDescription";

const wrapper = ({ children }: { children: ReactNode }) => (
  <I18nProvider i18n={i18n}>{children}</I18nProvider>
);

const quadrants: Partial<NolanQuadrants> = {
  topLeft: { names: { extreme: "Skrajna czerwona" } },
};

const POSITION = getNolanPosition(
  { start: 77, end: 23 },
  { start: 67, end: 33 },
);
const OTHER_EXTREME = getNolanPosition(
  { start: 100, end: 0 },
  { start: 0, end: 100 },
) as NolanPosition;
const OTHER_CENTRE = getNolanPosition(
  { start: 50, end: 50 },
  { start: 50, end: 50 },
) as NolanPosition;

const createOther = (
  name: string | undefined,
  position: NolanPosition,
): NolanOther => ({
  orientation: createOrientation("friend", name, { type: "person" }),
  position,
});

const describeMap = (input: Partial<MapDescriptionInput> = {}) =>
  renderHook(
    () =>
      useMapDescription({
        title: "Umiarkowana zielona",
        horizontalName: "Gospodarka",
        verticalName: "Światopogląd",
        position: POSITION,
        quadrants,
        centreName: "Centrum",
        ...input,
      }),
    { wrapper },
  ).result.current;

describe("useMapDescription()", () => {
  describe("given a position", () => {
    it("returns the title and both axes with their coordinates", () => {
      expect(describeMap()).toBe(
        "Umiarkowana zielona. Gospodarka: -0.54, Światopogląd: -0.34",
      );
    });

    it("leaves the title out when there is none", () => {
      expect(describeMap({ title: "" })).toBe(
        "Gospodarka: -0.54, Światopogląd: -0.34",
      );
    });
  });

  describe("given no position", () => {
    it("returns the title alone", () => {
      expect(describeMap({ title: "Brak wyniku", position: null })).toBe(
        "Brak wyniku",
      );
    });
  });

  describe("given the other side", () => {
    it("adds their quadrant name", () => {
      expect(
        describeMap({ others: [createOther(" Rafał ", OTHER_EXTREME)] }),
      ).toBe(
        "Umiarkowana zielona. Gospodarka: -0.54, Światopogląd: -0.34. Rafał: Skrajna czerwona",
      );
    });

    it("names them by the centre name at the centre or in an unnamed quadrant", () => {
      expect(
        describeMap({ others: [createOther("Rafał", OTHER_CENTRE)] }),
      ).toContain("Rafał: Centrum");
      expect(
        describeMap({
          others: [createOther("Rafał", OTHER_EXTREME)],
          quadrants: {},
        }),
      ).toContain("Rafał: Centrum");
    });

    it("leaves them out without a name or a quadrant name", () => {
      const plain =
        "Umiarkowana zielona. Gospodarka: -0.54, Światopogląd: -0.34";

      expect(
        describeMap({ others: [createOther(undefined, OTHER_EXTREME)] }),
      ).toBe(plain);
      expect(
        describeMap({
          others: [createOther("Rafał", OTHER_CENTRE)],
          centreName: undefined,
        }),
      ).toBe(plain);
    });
  });

  describe("given a group", () => {
    it("adds the quadrant name of each of them, in order", () => {
      expect(
        describeMap({
          others: [
            createOther("Rafał", OTHER_EXTREME),
            createOther("Ola", OTHER_CENTRE),
          ],
        }),
      ).toBe(
        "Umiarkowana zielona. Gospodarka: -0.54, Światopogląd: -0.34. Rafał: Skrajna czerwona. Ola: Centrum",
      );
    });
  });
});
