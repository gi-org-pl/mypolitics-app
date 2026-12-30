import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { VersionsButton } from "./VersionsButton";

describe("VersionsButton", () => {
  it("names how many versions there are and opens them", () => {
    const onClick = vi.fn();

    renderWithI18n(
      <VersionsButton
        count={12}
        isOpen={false}
        controls="versions"
        onClick={onClick}
      />,
    );
    const button = screen.getByRole("button", { name: "Wersje: 12" });

    expect(button).toHaveAttribute("aria-expanded", "false");
    expect(button).not.toHaveAttribute("aria-controls");

    fireEvent.click(button);

    expect(onClick).toHaveBeenCalledOnce();
  });

  it.each([
    ["white", "bg-gi-ash"],
    ["ash", "bg-white"],
  ] as const)("shows on %s", (surface, className) => {
    renderWithI18n(
      <VersionsButton
        count={2}
        isOpen={false}
        controls="versions"
        surface={surface}
        onClick={vi.fn()}
      />,
    );

    expect(screen.getByRole("button")).toHaveClass(className);
  });

  describe("given open versions", () => {
    it("points at them", () => {
      renderWithI18n(
        <VersionsButton
          count={2}
          isOpen
          controls="versions"
          onClick={vi.fn()}
        />,
      );
      const button = screen.getByRole("button", { name: "Wersje: 2" });

      expect(button).toHaveAttribute("aria-expanded", "true");
      expect(button).toHaveAttribute("aria-controls", "versions");
    });
  });
});
