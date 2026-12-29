import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";
import { renderHookWithI18n } from "@/utils/vitest/renderHookWithI18n";

import { useAxisStatements } from "./useAxisStatements";

const createAxis = (start: string, end: string) => ({
  id: start,
  label: start,
  start: { orientation: createOrientation(start, start) },
  end: { orientation: createOrientation(end, end) },
});

describe("useAxisStatements", () => {
  describe("given two axes", () => {
    it("asks about each of them twice, once for each side", () => {
      const { result } = renderHookWithI18n(() =>
        useAxisStatements(
          [createAxis("Autobus", "Samochód"), createAxis("Parki", "")],
          [
            { start: 10, end: 20 },
            { start: 20, end: 10 },
          ],
        ),
      );

      expect(result.current).toEqual([
        "„Autobus” to coś dla mnie.",
        "W tej sprawie rację ma „Wynik”.",
        "W tej sprawie rację ma „Samochód”.",
        "Częściej przekonuje mnie „Parki”.",
      ]);
    });
  });
});
