import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { findModule } from "@/utils/result-modules/resolvedModules.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ModuleInfoDialog } from "./ModuleInfoDialog";

describe("<ModuleInfoDialog />", () => {
  describe("given a module type that has a scene", () => {
    it.each([
      "nolan_chart",
      "double_axis",
      "archetype",
      "horizontal_bar",
      "single_axis",
      "traits",
      "multi_axis",
    ] as const)(
      "loads it, and puts the author's words beside it: %s",
      async (type) => {
        renderWithI18n(
          <ModuleInfoDialog
            module={{ ...findModule(type), description: "Słowa autora." }}
            isOpen
            onClose={() => undefined}
          />,
        );

        expect(screen.getByTestId("module-scene-loading")).toBeInTheDocument();
        expect(
          await screen.findByTestId("scene-stage", {}, { timeout: 10_000 }),
        ).toBeInTheDocument();
        expect(screen.getByText("Słowa autora.")).toBeVisible();
      },
    );
  });
});
