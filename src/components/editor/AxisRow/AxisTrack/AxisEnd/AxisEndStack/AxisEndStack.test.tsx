import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AxisEndStack } from "./AxisEndStack";

const setup = (props: Partial<Parameters<typeof AxisEndStack>[0]> = {}) => {
  const handlers = { onAdd: vi.fn(), onRemove: vi.fn() };

  renderWithI18n(
    <AxisEndStack
      label="Góra"
      side="end"
      orientations={[{ id: "a", name: "Kierowca" }]}
      hasFirst
      isDropTarget={false}
      isPhone={false}
      targetName="Transport · Góra"
      {...handlers}
      {...props}
    />,
  );

  return handlers;
};

describe("<AxisEndStack />", () => {
  describe("given an end with its first orientation", () => {
    it("shows the end's name, the further pills and the plus at the end's edge", () => {
      const { onAdd, onRemove } = setup();

      fireEvent.click(screen.getByRole("button", { name: "Usuń: Kierowca" }));
      fireEvent.click(
        screen.getByRole("button", {
          name: "Dodaj orientację: Transport · Góra",
        }),
      );

      expect(screen.getByText("Góra")).toBeTruthy();
      expect(screen.getByTestId("orientation-slot").className).toContain(
        "items-end",
      );
      expect(onRemove).toHaveBeenCalledWith("a");
      expect(onAdd).toHaveBeenCalledTimes(1);
    });
  });

  describe("given an end with no orientation yet", () => {
    it("shows only the end's name", () => {
      setup({ hasFirst: false, orientations: [], side: "start" });

      expect(screen.getByText("Góra")).toBeTruthy();
      expect(screen.queryByTestId("orientation-slot")).toBeNull();
      expect(screen.getByTestId("axis-end-stack").className).toContain(
        "items-start",
      );
    });
  });

  describe("while a pill is over the end", () => {
    it("tints and outlines the stack", () => {
      setup({ isDropTarget: true });

      const stack = screen.getByTestId("axis-end-stack");

      expect(stack.getAttribute("data-drop-target")).toBe("true");
      expect(stack.className).toContain("outline-dashed");
    });
  });

  describe("on a phone", () => {
    it("shows round avatars", () => {
      setup({ isPhone: true });

      expect(
        screen.getByRole("button", { name: "Zmień orientację: Kierowca" }),
      ).toBeTruthy();
    });
  });
});
