import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { DebugBadge } from "./DebugBadge";

describe("<DebugBadge />", () => {
  it("says the debug mode is on", () => {
    renderWithI18n(<DebugBadge onTurnOff={vi.fn()} />);

    expect(screen.getByRole("status")).toHaveTextContent("Debug");
  });

  it("is pinned to the corner of the window", () => {
    renderWithI18n(<DebugBadge onTurnOff={vi.fn()} />);

    expect(screen.getByRole("status")).toHaveClass(
      "fixed",
      "bottom-3",
      "left-3",
    );
  });

  describe("when its button is pressed", () => {
    it("turns the mode off", () => {
      const onTurnOff = vi.fn();

      renderWithI18n(<DebugBadge onTurnOff={onTurnOff} />);
      fireEvent.click(
        screen.getByRole("button", { name: "Wyłącz tryb debugowania" }),
      );

      expect(onTurnOff).toHaveBeenCalledTimes(1);
    });
  });
});
