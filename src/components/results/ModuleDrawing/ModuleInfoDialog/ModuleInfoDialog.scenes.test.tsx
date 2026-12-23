import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import type { ResolvedModule } from "@/types/results";
import { SCENE_RANKING } from "@/utils/module-scene/sceneModules.fixtures";
import {
  findFriendModule,
  findModule,
} from "@/utils/result-modules/resolvedModules.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ModuleInfoDialog } from "./ModuleInfoDialog";

// The same module with a description of every orientation in it, which on a
// card is what makes the mark of an orientation a button.
const describeOrientations = (module: ResolvedModule): ResolvedModule =>
  JSON.parse(JSON.stringify(module), (key, value) =>
    key === "orientation" ? { ...value, description: "Opis." } : value,
  );

const renderDialog = (module: ResolvedModule) =>
  renderWithI18n(
    <ModuleInfoDialog
      module={{ ...module, description: "Słowa autora." }}
      isOpen
      onClose={() => undefined}
    />,
  );

describe("<ModuleInfoDialog />", () => {
  describe("given a ranking without values", () => {
    it.each<[string, ResolvedModule]>([
      ["linked parties", findModule("horizontal_bar")],
      ["nobody", { ...SCENE_RANKING, entries: [] }],
    ])("explains it in words, with no sample question: %s", (_, module) => {
      renderDialog(module);

      expect(screen.getByTestId("module-illustration")).toBeInTheDocument();
      expect(screen.getByText("Słowa autora.")).toBeVisible();
      expect(
        screen.queryByTestId("module-scene-loading"),
      ).not.toBeInTheDocument();
    });
  });

  describe("given a module type that has a scene", () => {
    it.each<ResolvedModule>([
      findModule("nolan_chart"),
      findModule("double_axis"),
      findModule("archetype"),
      findFriendModule("horizontal_bar"),
      findModule("single_axis"),
      findModule("traits"),
      findModule("multi_axis"),
    ])(
      "loads it beside the author's words, with nothing that opens a dialog over it: $type",
      async (module) => {
        renderDialog(describeOrientations(module));

        expect(screen.getByTestId("module-scene-loading")).toBeInTheDocument();
        expect(
          await screen.findByTestId("scene-stage", {}, { timeout: 10_000 }),
        ).toBeInTheDocument();
        expect(screen.getByText("Słowa autora.")).toBeVisible();
        expect(
          screen.queryByRole("button", { name: /^Szczegóły/ }),
        ).not.toBeInTheDocument();
      },
    );
  });
});
