import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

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
    it("has a grip, which takes what the drag layer gives it", () => {
      for (const variant of ["pool", "panel", "dragged", "trace"] as const) {
        const { unmount } = renderWithI18n(
          <OrientationPill
            orientation={orientation}
            variant={variant}
            handleProps={{ "aria-roledescription": "uchwyt" }}
          />,
        );

        expect(
          screen
            .getByTestId("orientation-pill-grip")
            .getAttribute("aria-roledescription"),
        ).toBe("uchwyt");
        unmount();
      }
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
});
