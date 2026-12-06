import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { OrientationSwitch } from "./OrientationSwitch";
import { choices } from "./OrientationSwitch.fixtures";

const renderSwitch = (currentId = "liberal") => {
  const handlers = { onSwitch: vi.fn(), onShowAll: vi.fn() };

  renderWithI18n(
    <OrientationSwitch choices={choices} currentId={currentId} {...handlers} />,
  );

  return handlers;
};

const getSwitch = () =>
  within(screen.getByRole("navigation", { name: "Inne orientacje" }));

describe("<OrientationSwitch />", () => {
  describe("given the orientation compared now", () => {
    it("shows it pressed, then the closest others of its type with their agreement", () => {
      renderSwitch();

      expect(
        getSwitch().getByRole("button", { pressed: true }),
      ).toHaveTextContent("Liberał51%");
      expect(
        getSwitch()
          .getAllByRole("button", { pressed: false })
          .map((button) => button.textContent),
      ).toEqual(["Zielony70%", "Anarchista62%", "Socjalista44%"]);
    });

    it("switches to another one, or goes back to the picker", () => {
      const { onSwitch, onShowAll } = renderSwitch();

      fireEvent.click(getSwitch().getByRole("button", { name: /Zielony/ }));
      fireEvent.click(getSwitch().getByRole("button", { name: "Wszystkie" }));

      expect(onSwitch).toHaveBeenCalledWith("green");
      expect(onShowAll).toHaveBeenCalledOnce();
    });
  });

  describe("given an orientation that is not among the choices", () => {
    it("draws nothing", () => {
      renderSwitch("unknown");

      expect(screen.queryByRole("navigation")).not.toBeInTheDocument();
    });
  });
});
