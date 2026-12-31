import { afterEach, describe, expect, it } from "vitest";

import { RESEARCH_PROBE_HANDED_IN_STORAGE_KEY } from "@/constants/research-probe";

import { rememberHandedInProbe } from "./rememberHandedInProbe";

describe("rememberHandedInProbe()", () => {
  afterEach(() => {
    localStorage.clear();
  });

  describe("given a survey that was handed in", () => {
    it("writes down the identifier of the survey and nothing else", () => {
      rememberHandedInProbe("probe");

      expect({ ...localStorage }).toEqual({
        [RESEARCH_PROBE_HANDED_IN_STORAGE_KEY]: "probe",
      });
    });

    it("keeps the last one only", () => {
      rememberHandedInProbe("probe");
      rememberHandedInProbe("next-probe");

      expect(localStorage.getItem(RESEARCH_PROBE_HANDED_IN_STORAGE_KEY)).toBe(
        "next-probe",
      );
    });
  });
});
