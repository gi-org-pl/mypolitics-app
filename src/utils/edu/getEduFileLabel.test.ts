import { describe, expect, it } from "vitest";
import { createMessage } from "@/utils/vitest/createMessage";

import { getEduFileLabel } from "./getEduFileLabel";

const FILE = {
  id: "guide",
  name: createMessage("Poradnik"),
  format: "PDF" as const,
};

describe("getEduFileLabel()", () => {
  describe("given a file with a size", () => {
    it("names the format and the size", () => {
      expect(getEduFileLabel({ ...FILE, sizeBytes: 22_453_008 }, "pl")).toMatch(
        /^PDF, 21[,.]4 MB$/,
      );
    });
  });

  describe("given a file without a size", () => {
    it("names the format only", () => {
      expect(getEduFileLabel(FILE, "pl")).toBe("PDF");
    });
  });
});
