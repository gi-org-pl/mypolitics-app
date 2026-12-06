import { act, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizLearnIdentity } from "./QuizLearnIdentity";

const IDENTITY = createOrientation("cd", "Centrowy demokrata", {
  type: "identity",
  color: "#945BA4",
  imageUrl: "/cd.svg",
});

const renderIdentity = (isPlaying?: boolean) =>
  renderWithI18n(
    <QuizLearnIdentity
      orientation={IDENTITY}
      palette={["#945BA4", "#4EB96F", "#0092B8"]}
      isPlaying={isPlaying}
    />,
  );

const getShown = (container: HTMLElement) =>
  Array.from(container.querySelectorAll("[data-shown]")).map((element) =>
    element.getAttribute("data-shown"),
  );

describe("<QuizLearnIdentity />", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.stubGlobal(
      "matchMedia",
      vi.fn(() => ({ matches: false })),
    );
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  describe("before it plays", () => {
    it("shows the pieces apart, and neither the avatar nor the name", () => {
      const { container } = renderIdentity(false);

      expect(container.querySelectorAll("[data-gathered=false]")).toHaveLength(
        3,
      );
      expect(getShown(container)).toEqual(["false", "false"]);
      expect(
        screen.getByRole("img", { name: /awatar tożsamości/ }),
      ).toBeInTheDocument();
    });
  });

  describe("when it plays", () => {
    it("gathers the pieces, shows the avatar, then the name with its match", () => {
      const { container } = renderIdentity(true);

      act(() => vi.advanceTimersByTime(800));

      expect(container.querySelectorAll("[data-gathered=true]")).toHaveLength(
        3,
      );
      expect(getShown(container)).toEqual(["false", "false"]);

      act(() => vi.advanceTimersByTime(800));

      expect(getShown(container)).toEqual(["true", "false"]);

      act(() => vi.advanceTimersByTime(800));

      expect(getShown(container)).toEqual(["true", "true"]);
      expect(container).toHaveTextContent("Centrowy demokrata");
      expect(container).toHaveTextContent("85%");
    });
  });

  describe("under reduced motion", () => {
    it("shows the last frame at once", () => {
      vi.stubGlobal(
        "matchMedia",
        vi.fn(() => ({ matches: true })),
      );
      const { container } = renderIdentity(false);

      expect(getShown(container)).toEqual(["true", "true"]);
    });
  });
});
