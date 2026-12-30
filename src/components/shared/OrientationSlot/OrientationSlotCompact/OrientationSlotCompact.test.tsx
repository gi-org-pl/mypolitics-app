import { screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { AVATAR_IDENTITIES } from "@/utils/avatar/config/avatarIdentities.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { OrientationSlotCompact } from "./OrientationSlotCompact";

describe("<OrientationSlotCompact />", () => {
  describe("given an empty end", () => {
    it("is a round plus named after its target", () => {
      renderWithI18n(
        <OrientationSlotCompact
          onAdd={vi.fn()}
          isDropTarget={false}
          targetName="Dół"
        />,
      );

      expect(
        screen.getByRole("button", { name: "Dodaj orientację: Dół" }),
      ).toHaveClass("hover:bg-gi-ash");
      expect(screen.queryByTestId("orientation-avatar")).toBeNull();
    });

    it("is named plainly without a target, and marked while a pill is over it", () => {
      renderWithI18n(<OrientationSlotCompact onAdd={vi.fn()} isDropTarget />);

      expect(
        screen.getByRole("button", { name: "Dodaj orientację" }).className,
      ).toContain("border-gi-primary");
      expect(screen.getByTestId("slot-plus").className).toContain("bg-white");
    });
  });

  describe("given an orientation", () => {
    it("shows its 40 px avatar", () => {
      renderWithI18n(
        <OrientationSlotCompact
          orientation={{ id: "a", name: "Rowerzysta" }}
          onAdd={vi.fn()}
          isDropTarget={false}
        />,
      );

      expect(screen.getByTestId("orientation-avatar").className).toContain(
        "size-10",
      );
      expect(
        screen.getByRole("button", { name: "Zmień orientację: Rowerzysta" }),
      ).toHaveClass("hover:brightness-90");
    });

    it("rings the avatar while a pill is over it", () => {
      renderWithI18n(
        <OrientationSlotCompact
          orientation={{ id: "a", name: "Rowerzysta" }}
          onAdd={vi.fn()}
          isDropTarget
        />,
      );

      expect(
        screen.getByRole("button", { name: "Zmień orientację: Rowerzysta" })
          .className,
      ).toContain("outline-dashed");
    });
  });

  describe("given avatar keys", () => {
    it("draws the avatar in its mark", () => {
      renderWithI18n(
        <OrientationSlotCompact
          orientation={{
            id: "a",
            name: "Rowerzysta",
            avatar: { kind: "drawing", config: AVATAR_IDENTITIES[0].config },
          }}
          onAdd={vi.fn()}
          isDropTarget={false}
        />,
      );

      expect(
        within(screen.getByTestId("orientation-avatar")).getByTestId(
          "avatar-renderer",
        ),
      ).toBeTruthy();
    });
  });
});
