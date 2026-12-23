import { render, screen } from "@testing-library/react";
import { type ComponentType, lazy } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import type { ResolvedModule } from "@/types/results";
import { SCENE_COMPASS } from "@/utils/module-scene/sceneModules.fixtures";

import { ModuleScene } from "./ModuleScene";

const Title: ComponentType<{ module: ResolvedModule }> = ({ module }) => (
  <p>{module.title}</p>
);

describe("<ModuleScene />", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe("given a scene whose script is loading", () => {
    it("keeps an empty stage, then draws the module", async () => {
      render(
        <ModuleScene
          module={SCENE_COMPASS}
          Scene={lazy(async () => ({ default: Title }))}
          onFail={vi.fn()}
        />,
      );

      expect(screen.getByTestId("module-scene-loading")).toBeInTheDocument();
      expect(await screen.findByText("Kompas miasta")).toBeInTheDocument();
      expect(screen.queryByTestId("module-scene-loading")).toBeNull();
    });
  });

  describe("given a scene that breaks", () => {
    it("says so and draws nothing", () => {
      vi.spyOn(console, "error").mockImplementation(() => undefined);
      const onFail = vi.fn();
      const Broken = () => {
        throw new Error("broken");
      };

      const { container } = render(
        <ModuleScene module={SCENE_COMPASS} Scene={Broken} onFail={onFail} />,
      );

      expect(onFail).toHaveBeenCalledTimes(1);
      expect(container).toBeEmptyDOMElement();
    });
  });
});
