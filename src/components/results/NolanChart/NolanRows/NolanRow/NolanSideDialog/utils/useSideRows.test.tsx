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

const getRows = (members: CompassSideMember[]) =>
  renderHook(() => useSideRows(members), { wrapper }).result.current;

describe("useSideRows()", () => {
  describe("given a side with one orientation", () => {
    it("gives the row its pull as the value, and no badge", () => {
      expect(getRows([{ orientation: left, value: 51, pull: 51 }])).toEqual([
        { orientation: left, value: 51 },
      ]);
    });
  });

  describe("given a side with several orientations", () => {
    it("gives each row its pull as the value and the taker's own score, rounded, as its badge", () => {
      expect(
        getRows([
          { orientation: green, value: 100, pull: 20 },
          { orientation: left, value: 66.6, pull: 40 },
        ]),
      ).toEqual([
        {
          orientation: green,
          value: 20,
          badge: { text: "Twój wynik: 100%" },
        },
        {
          orientation: left,
          value: 40,
          badge: { text: "Twój wynik: 67%" },
        },
      ]);
    });

    it("gives an orientation without a score of its own no badge and no value", () => {
      expect(
        getRows([{ orientation: left }, { orientation: green, pull: 10 }])[0],
      ).toEqual({ orientation: left, value: undefined });
    });
  });
});
