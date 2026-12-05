import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { OrientationPillRemove } from "./OrientationPillRemove";

describe("<OrientationPillRemove />", () => {
  describe("when clicked", () => {
    it("calls its handler", () => {
      const onRemove = vi.fn();

      renderWithI18n(
        <OrientationPillRemove name="Rowerzysta" onRemove={onRemove} />,
      );
      fireEvent.click(screen.getByRole("button", { name: "Usuń: Rowerzysta" }));

      expect(onRemove).toHaveBeenCalledTimes(1);
    });
  });
});
