import { describe, expect, it } from "vitest";

import { createAxisPair } from "@/utils/vitest/createAxisPair";
import { renderHookWithI18n } from "@/utils/vitest/renderHookWithI18n";

import { useNamedAxes } from "./useNamedAxes";

const bus = createAxisPair("bus", "Autobus", "Samochód", 40, 60);
const bike = createAxisPair("bike", "Drogi rowerowe", "Jezdnie", 70, 30);
const parks = createAxisPair("parks", "Parki", "Parkingi", 80, 20);

const getNames = (...params: Parameters<typeof useNamedAxes>) =>
  renderHookWithI18n(() => useNamedAxes(...params)).result.current.map(
    ({ id, name }) => [id, name],
  );

describe("useNamedAxes()", () => {
  describe("given groups", () => {
    it("calls an axis alone in its group by the group, the others by their sides", () => {
      expect(
        getNames([
          { name: "Transport", axes: [bus, bike] },
          { name: "Zieleń", axes: [parks] },
        ]),
      ).toEqual([
        ["bus", "Autobus / Samochód"],
        ["bike", "Drogi rowerowe / Jezdnie"],
        ["parks", "Zieleń"],
      ]);
    });
  });

  describe("given a group and sides without names", () => {
    it("calls the axis by where its sides stand", () => {
      expect(
        getNames([{ axes: [createAxisPair("empty", "", " ", 40, 60)] }]),
      ).toEqual([["empty", "Lewa strona / Prawa strona"]]);
    });
  });

  describe("given an axis without a percent", () => {
    it("leaves it out, and the one left goes by its sides", () => {
      expect(
        getNames([
          {
            name: "Transport",
            axes: [bus, createAxisPair("bike", "Rowery", "Jezdnie", 70)],
          },
        ]),
      ).toEqual([["bus", "Autobus / Samochód"]]);
    });
  });

  describe("given axes that would be called the same", () => {
    it("tells them apart by their groups, and by a number in one group", () => {
      expect(
        getNames([
          { name: "Centrum", axes: [bus, { ...bus, id: "second" }] },
          { name: "Osiedla", axes: [{ ...bus, id: "third" }, bike] },
          { name: "Zieleń", axes: [parks] },
          { name: "Zieleń", axes: [{ ...bike, id: "gardens" }] },
        ]),
      ).toEqual([
        ["bus", "Centrum: Autobus / Samochód"],
        ["second", "Centrum: Autobus / Samochód (2)"],
        ["third", "Osiedla: Autobus / Samochód"],
        ["bike", "Drogi rowerowe / Jezdnie"],
        ["parks", "Zieleń: Parki / Parkingi"],
        ["gardens", "Zieleń: Drogi rowerowe / Jezdnie"],
      ]);
    });
  });
});
