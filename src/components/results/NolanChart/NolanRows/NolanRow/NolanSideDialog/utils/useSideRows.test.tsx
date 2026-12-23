import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it } from "vitest";

import type { CompassSideMember } from "@/types/results";
import { createOrientation } from "@/utils/vitest/createOrientation";

import { useSideRows } from "./useSideRows";

const wrapper = ({ children }: { children: ReactNode }) => (
  <I18nProvider i18n={i18n}>{children}</I18nProvider>
);

const left = createOrientation("left", "Interwencjonizm");
const green = createOrientation("green", "Ekologia");

const getRows = (members: CompassSideMember[], total: number) =>
  renderHook(() => useSideRows(members, total), { wrapper }).result.current;

describe("useSideRows()", () => {
  describe("given a side with one orientation", () => {
    it("gives the row the taker's own score as the value and its influence on the axis as the tag", () => {
      expect(getRows([{ orientation: left, value: 51, pull: 51 }], 51)).toEqual(
        [{ orientation: left, value: 51, badge: { text: "Wpływ na oś: 51%" } }],
      );
    });
  });

  describe("given a side with several orientations", () => {
    it("gives each row its own score as the value and its influence, rounded, as the tag", () => {
      expect(
        getRows(
          [
            { orientation: green, value: 61, pull: 27.6 },
            { orientation: left, value: 42.4, pull: 22.4 },
          ],
          50,
        ),
      ).toEqual([
        { orientation: green, value: 61, badge: { text: "Wpływ na oś: 28%" } },
        { orientation: left, value: 42.4, badge: { text: "Wpływ na oś: 22%" } },
      ]);
    });
  });

  describe("given an orientation without a score or a pull", () => {
    it("gives its row no value and no tag", () => {
      expect(getRows([{ orientation: left }], 0)[0]).toEqual({
        orientation: left,
        value: undefined,
      });
    });
  });
});
