import { fireEvent, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { SCENE_TRAITS } from "@/utils/module-scene/sceneModules.fixtures";
import { renderScene } from "@/utils/vitest/module-scene/renderScene";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { TraitsScene } from "./TraitsScene";

const answer = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }));

const isHeld = () =>
  screen.getByTestId("trait-label").dataset.earned === "true";

describe("<TraitsScene />", () => {
  beforeEach(() => stubReducedMotion(true));

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  describe("given a trait the person has", () => {
    it("shows its ring closed, and the rule", () => {
      renderScene(<TraitsScene module={SCENE_TRAITS} />);

      expect(
        screen.getByRole("img", {
          name: "Rowerem przez cały rok: komplet punktów w 3 z 3 pytań",
        }),
      ).toBeInTheDocument();
      expect(isHeld()).toBe(true);
      expect(screen.getByRole("status")).toHaveTextContent(
        "Cecha wymaga kompletu punktów w każdym swoim pytaniu.",
      );
    });
  });

  describe("when one question gives less than it can", () => {
    it("takes the trait away, until that question gives all again", () => {
      renderScene(<TraitsScene module={SCENE_TRAITS} />);

      answer("Częściowo za");

      expect(isHeld()).toBe(false);
      expect(screen.getByRole("status")).toHaveTextContent(
        "Brakuje kompletu w 1 pytaniu, więc cechy nie ma.",
      );

      answer("Zdecydowanie za");
      answer("Zdecydowanie za");
      expect(isHeld()).toBe(false);

      answer("Zdecydowanie za");
      expect(isHeld()).toBe(true);
      expect(screen.getByRole("status")).toHaveTextContent(
        "Komplet punktów - cecha zdobyta.",
      );
    });
  });

  describe("given no trait of the person", () => {
    it("lets the first answer win one, and the way back takes it away", () => {
      const { goBack } = renderScene(
        <TraitsScene module={{ ...SCENE_TRAITS, earnedIds: [] }} />,
      );

      expect(isHeld()).toBe(false);
      answer("Zdecydowanie za");
      expect(isHeld()).toBe(true);

      goBack();
      expect(isHeld()).toBe(false);
    });
  });
});
