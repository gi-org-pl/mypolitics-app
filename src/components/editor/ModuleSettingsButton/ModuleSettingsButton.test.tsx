import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ModuleSettingsButton } from "./ModuleSettingsButton";
import type { ModuleSettingsButtonProps } from "./ModuleSettingsButton.types";

const renderGear = (props: Partial<ModuleSettingsButtonProps> = {}) => {
  const onClick = vi.fn();

  renderWithI18n(
    <ModuleSettingsButton
      name="Ranking"
      isSelected={false}
      onClick={onClick}
      {...props}
    />,
  );

  return {
    onClick,
    gear: screen.getByRole("button", { name: "Ustawienia modułu: Ranking" }),
  };
};

describe("<ModuleSettingsButton />", () => {
  describe("given closed settings", () => {
    it("is grey, collapsed, and opens them", () => {
      const { gear, onClick } = renderGear();

      fireEvent.click(gear);

      expect(gear.getAttribute("aria-expanded")).toBe("false");
      expect(gear.className).toContain("bg-gi-ash");
      expect(onClick).toHaveBeenCalledTimes(1);
    });

    it("is white on the grey header", () => {
      expect(renderGear({ isOnTint: true }).gear.className).toContain(
        "bg-white",
      );
    });
  });

  describe("given open settings", () => {
    it("is filled and expanded", () => {
      const { gear } = renderGear({ isSelected: true });

      expect(gear.getAttribute("aria-expanded")).toBe("true");
      expect(gear.className).toContain("bg-gi-primary");
    });
  });
});
