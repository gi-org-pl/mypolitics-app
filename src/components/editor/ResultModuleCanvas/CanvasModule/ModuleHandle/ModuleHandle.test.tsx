import { screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ModuleHandle } from "./ModuleHandle";

describe("<ModuleHandle />", () => {
  describe("given a module", () => {
    it("is the grip that moves it, named after it, with the drag's handlers", () => {
      const ref = vi.fn();

      renderWithI18n(
        <ModuleHandle
          name="Komitety"
          handleProps={{ ref, "aria-roledescription": "sortable" }}
        />,
      );

      const grip = screen.getByRole("button", {
        name: "Przenieś moduł: Komitety",
      });

      expect(grip.getAttribute("aria-roledescription")).toBe("sortable");
      expect(ref).toHaveBeenCalledWith(grip);
    });
  });
});
