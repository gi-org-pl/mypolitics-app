import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { AVATAR_IDENTITIES } from "@/utils/avatar/config/avatarIdentities.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { OrientationPill } from "./OrientationPill";

const orientation = { name: "Rowerzysta", color: "#2E9E8F" };

describe("<OrientationPill />", () => {
  describe("given an orientation", () => {
    it("shows its name and avatar", () => {
      renderWithI18n(<OrientationPill orientation={orientation} />);

      expect(screen.getByText("Rowerzysta")).toBeTruthy();
      expect(screen.getByTestId("orientation-avatar")).toBeTruthy();
    });
  });

  describe("in the pool, the side panel, dragged or as a trace", () => {
    it("shows a grip, hidden from a screen reader", () => {
      for (const variant of ["pool", "panel", "dragged", "trace"] as const) {
        const { unmount } = renderWithI18n(
          <OrientationPill orientation={orientation} variant={variant} />,
        );

        expect(
          screen
            .getByTestId("orientation-pill-grip")
            .getAttribute("aria-hidden"),
        ).toBe("true");
        unmount();
      }
    });
  });

  describe("given what the drag layer puts on it", () => {
    it("takes it on the whole pill, which shows a hand and a focus outline", () => {
      renderWithI18n(
        <OrientationPill
          orientation={orientation}
          variant="pool"
          handleProps={{
            role: "button",
            "aria-label": "Przeciągnij: Rowerzysta",
          }}
        />,
      );
      const pill = screen.getByRole("button", {
        name: "Przeciągnij: Rowerzysta",
      });

      expect(pill).toBe(screen.getByTestId("orientation-pill"));
      expect(pill.className).toContain("cursor-grab");
      expect(pill).toHaveClass("hover:bg-gi-ash");
      expect(pill.className).toContain("touch-manipulation");
      expect(pill.className).toContain("focus-visible:outline-2");
      expect(
        screen.getByTestId("orientation-pill-grip").getAttribute("role"),
      ).toBeNull();
    });
  });

  describe("without what the drag layer gives", () => {
    it("is not drawn as something to take", () => {
      renderWithI18n(
        <OrientationPill orientation={orientation} variant="pool" />,
      );

      expect(screen.getByTestId("orientation-pill").className).not.toContain(
        "cursor-grab",
      );
      expect(screen.getByTestId("orientation-pill")).not.toHaveClass(
        "hover:bg-gi-ash",
      );
    });
  });

  describe("read-only, or in a target", () => {
    it("has no grip", () => {
      for (const variant of ["readOnly", "target"] as const) {
        const { unmount } = renderWithI18n(
          <OrientationPill orientation={orientation} variant={variant} />,
        );

        expect(screen.queryByTestId("orientation-pill-grip")).toBeNull();
        unmount();
      }
    });
  });

  describe("in a target with a remove handler", () => {
    it("has a remove button named after the orientation that calls it", () => {
      const onRemove = vi.fn();

      renderWithI18n(
        <OrientationPill
          orientation={orientation}
          variant="target"
          onRemove={onRemove}
        />,
      );
      fireEvent.click(screen.getByRole("button", { name: "Usuń: Rowerzysta" }));

      expect(onRemove).toHaveBeenCalledTimes(1);
    });
  });

  describe("outside a target", () => {
    it("has no remove button, even with a handler", () => {
      renderWithI18n(
        <OrientationPill
          orientation={orientation}
          variant="pool"
          onRemove={vi.fn()}
        />,
      );

      expect(screen.queryByRole("button")).toBeNull();
    });
  });

  describe("given a long name over several lines", () => {
    it("shows it on one line and keeps the full name as its title", () => {
      renderWithI18n(
        <OrientationPill
          orientation={{ name: "Komitet\n  Zielone   Miasto" }}
        />,
      );

      expect(screen.getByTestId("orientation-pill").getAttribute("title")).toBe(
        "Komitet Zielone Miasto",
      );
    });
  });

  describe("when it is placed on a target or lifted under the pointer", () => {
    it("pops in; in the pool it moves its colours to the trace and back", () => {
      for (const variant of ["target", "dragged"] as const) {
        const { unmount } = renderWithI18n(
          <OrientationPill orientation={orientation} variant={variant} />,
        );

        expect(screen.getByTestId("orientation-pill").className).toContain(
          "starting:scale-95",
        );
        unmount();
      }

      renderWithI18n(
        <OrientationPill orientation={orientation} variant="pool" />,
      );
      expect(screen.getByTestId("orientation-pill").className).toContain(
        "transition-[color,background-color,border-color,outline-color,opacity]",
      );
    });
  });

  describe("when it is lifted under the pointer", () => {
    it("draws its dark edge with a ring outside a 1 px border, so it keeps the pool pill's width", () => {
      renderWithI18n(
        <OrientationPill orientation={orientation} variant="dragged" />,
      );
      const pill = screen.getByTestId("orientation-pill");

      expect(pill.className).toContain("ring-1");
      expect(pill.className).not.toContain("border-2");
    });
  });

  describe("given avatar keys", () => {
    it("draws the avatar in its mark", () => {
      renderWithI18n(
        <OrientationPill
          orientation={{
            ...orientation,
            avatar: { kind: "drawing", config: AVATAR_IDENTITIES[0].config },
          }}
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
