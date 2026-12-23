import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { choices } from "../OrientationSwitch.fixtures";
import { SwitchChip } from "./SwitchChip";

describe("<SwitchChip />", () => {
  describe("given the orientation compared now", () => {
    it("is pressed and outlined", () => {
      renderWithI18n(
        <SwitchChip choice={choices[0]} isCurrent onSwitch={vi.fn()} />,
      );

      expect(screen.getByRole("button")).toHaveAttribute(
        "aria-pressed",
        "true",
      );
      expect(screen.getByRole("button")).toHaveClass("border-gi-primary");
    });
  });

  describe("given an orientation with a drawn avatar", () => {
    it("draws it in place of the image", () => {
      const orientation = {
        ...choices[0].orientation,
        imageUrl: "/liberal.svg",
        avatar: { kind: "emoji", emoji: "🗽" } as const,
      };

      renderWithI18n(
        <SwitchChip
          choice={{ ...choices[0], orientation }}
          onSwitch={vi.fn()}
        />,
      );

      expect(screen.getByTestId("avatar-renderer")).toHaveTextContent("🗽");
    });
  });

  describe("given another one", () => {
    it("is not pressed, and switches to it", () => {
      const onSwitch = vi.fn();

      renderWithI18n(<SwitchChip choice={choices[2]} onSwitch={onSwitch} />);
      fireEvent.click(screen.getByRole("button", { name: /Zielony/ }));

      expect(screen.getByRole("button")).toHaveAttribute(
        "aria-pressed",
        "false",
      );
      expect(onSwitch).toHaveBeenCalledWith("green");
    });
  });
});
