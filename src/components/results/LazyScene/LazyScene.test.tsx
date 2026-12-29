import { render, screen } from "@testing-library/react";
import { lazy } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { LazyScene } from "./LazyScene";

const Toy = () => <p>Kompas miasta</p>;

describe("<LazyScene />", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe("given a scene whose script is loading", () => {
    it("keeps an empty stage, then draws the scene", async () => {
      const Scene = lazy(async () => ({ default: Toy }));

      render(
        <LazyScene onFail={vi.fn()}>
          <Scene />
        </LazyScene>,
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
        <LazyScene onFail={onFail}>
          <Broken />
        </LazyScene>,
      );

      expect(onFail).toHaveBeenCalledTimes(1);
      expect(container).toBeEmptyDOMElement();
    });
  });
});
