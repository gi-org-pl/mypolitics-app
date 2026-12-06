import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { SlotPlus } from "./SlotPlus";

describe("<SlotPlus />", () => {
  describe("given nothing over the slot", () => {
    it("is a grey circle hidden from screen readers", () => {
      render(<SlotPlus />);

      const plus = screen.getByTestId("slot-plus");

      expect(plus.className).toContain("bg-gi-ash");
      expect(plus.getAttribute("aria-hidden")).toBe("true");
    });
  });

  describe("given a pill over the slot", () => {
    it("is a white circle", () => {
      render(<SlotPlus isDropTarget />);

      expect(screen.getByTestId("slot-plus").className).toContain("bg-white");
    });
  });
});
