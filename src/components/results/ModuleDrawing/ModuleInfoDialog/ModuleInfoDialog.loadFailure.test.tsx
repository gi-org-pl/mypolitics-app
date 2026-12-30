import { screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { findModule } from "@/utils/result-modules/resolvedModules.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ModuleInfoDialog } from "./ModuleInfoDialog";

// The script of the scene cannot be downloaded. A module of its own, as
// `lazy` keeps what it loaded.
vi.mock("./ModuleInfoDialog.constants", async () => {
  const { lazy } = await import("react");

  return {
    MODULE_SCENES: {
      nolan_chart: lazy(() => Promise.reject(new TypeError("Failed to fetch"))),
    },
    STILL_SCENE_TYPES: new Set(),
  };
});

describe("<ModuleInfoDialog />", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe("given the scene cannot be downloaded", () => {
    it("explains the module with its illustration and the texts", async () => {
      vi.spyOn(console, "error").mockImplementation(() => undefined);

      renderWithI18n(
        <ModuleInfoDialog
          module={{
            ...findModule("nolan_chart"),
            description: "Słowa autora.",
          }}
          isOpen
          onClose={() => undefined}
        />,
      );

      expect(
        await screen.findByTestId("module-info-illustration"),
      ).toBeInTheDocument();
      expect(screen.getByText("Słowa autora.")).toBeVisible();
      expect(screen.getByRole("dialog")).not.toHaveClass("md:w-208");
    });
  });
});
