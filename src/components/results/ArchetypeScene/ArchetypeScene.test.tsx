import { act, fireEvent, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type { ResolvedModuleOf } from "@/components/results/ModuleDrawing/ModuleDrawing.types";
import {
  ARCHETYPE_SOURCE,
  OTHER_ARCHETYPE_SOURCE,
  UNANSWERED_ARCHETYPE_SOURCE,
} from "@/utils/module-scene/archetypeSource.fixtures";
import {
  type ResultSource,
  ResultSourceContext,
} from "@/utils/module-scene/resultSourceContext";
import {
  SCENE_ARCHETYPE,
  SCENE_LOW_ARCHETYPE,
  SCENE_WEAK_ARCHETYPE,
} from "@/utils/module-scene/sceneModules.fixtures";
import { renderScene } from "@/utils/vitest/module-scene/renderScene";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { ArchetypeScene } from "./ArchetypeScene";

const drawScene = (
  source: ResultSource | null,
  module: ResolvedModuleOf<"archetype"> = SCENE_ARCHETYPE,
) =>
  renderScene(
    <ResultSourceContext value={source}>
      <ArchetypeScene module={module} />
    </ResultSourceContext>,
  );

const getTitles = () =>
  screen
    .queryAllByRole("heading", { level: 3 })
    .map(({ textContent }) => textContent);

const getStatus = () => screen.getByRole("status");
const getName = () => screen.getByTestId("archetype-toy-name");

describe("<ArchetypeScene />", () => {
  beforeEach(() => stubReducedMotion(true));

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  describe("given the person's own result", () => {
    it("shows the closest character, what its percent makes, and the answers behind it", () => {
      drawScene(ARCHETYPE_SOURCE);

      expect(
        screen.getByRole("img", { name: "Miejski ogrodnik: 68%" }),
      ).toBeInTheDocument();
      expect(getName()).toHaveTextContent("Miejski ogrodnik");
      expect(getStatus()).toHaveTextContent("1. miejsce: Miejski ogrodnik");
      expect(getStatus()).toHaveTextContent(
        "Twoje odpowiedzi dały 68% możliwych punktów. Od 50% dopasowanie jest częściowe.",
      );
      expect(getTitles()).toEqual([
        "Z punktami 4 odpowiedzi",
        "Bez punktów 1 odpowiedź",
      ]);
    });
  });

  describe("when another character is picked", () => {
    it("names it also when it is no match", () => {
      drawScene(ARCHETYPE_SOURCE);
      fireEvent.click(
        screen.getByRole("button", { name: "Kierowca z zasady" }),
      );

      expect(getName()).toHaveTextContent("Kierowca z zasady");
      expect(getStatus()).toHaveTextContent("3. miejsce: Kierowca z zasady");
      expect(getStatus()).toHaveTextContent("Od 26% dopasowanie jest słabe.");
    });
  });

  describe("given a result whose answers are not shown", () => {
    it.each([
      ["somebody else's", OTHER_ARCHETYPE_SOURCE],
      ["saved without answers", UNANSWERED_ARCHETYPE_SOURCE],
      ["an example", null],
    ])("explains the match, and lists no answer: %s", (_, source) => {
      drawScene(source);

      expect(getStatus()).toHaveTextContent(
        "Odpowiedzi dały 68% możliwych punktów.",
      );
      expect(getTitles()).toEqual([]);
    });
  });

  describe("given a weak match", () => {
    it("names the closest one, and says that the match is weak", () => {
      drawScene(null, SCENE_WEAK_ARCHETYPE);

      expect(getName()).toHaveTextContent("Miejski ogrodnik");
      expect(getStatus()).toHaveTextContent("1. miejsce: Miejski ogrodnik");
      expect(getStatus()).toHaveTextContent("Od 26% dopasowanie jest słabe.");
    });
  });

  describe("given nobody close enough", () => {
    it("names nobody, as the card does, and says who is the closest", () => {
      drawScene(null, SCENE_LOW_ARCHETYPE);

      expect(getName()).toHaveTextContent("Brak dopasowania");
      expect(getStatus()).toHaveTextContent("Brak dopasowania");
      expect(getStatus()).toHaveTextContent(
        "Najbliżej: Miejski ogrodnik, 21% możliwych punktów.",
      );
    });

    it("names the closest one all the same where the module is set to", () => {
      drawScene(null, { ...SCENE_LOW_ARCHETYPE, lowMatch: "named" });

      expect(getName()).toHaveTextContent("Miejski ogrodnik");
      expect(getStatus()).toHaveTextContent("1. miejsce: Miejski ogrodnik");
    });
  });

  describe("given a character without a value", () => {
    it("leaves it out", () => {
      const [driver, ...others] = SCENE_ARCHETYPE.entries;

      drawScene(null, {
        ...SCENE_ARCHETYPE,
        entries: [{ ...driver, value: undefined }, ...others],
      });

      expect(
        screen.queryByRole("button", { name: "Kierowca z zasady" }),
      ).toBeNull();
    });
  });

  describe("given the points still fly", () => {
    it("closes the ring with them, and says the match once it is closed", () => {
      vi.useFakeTimers();
      stubReducedMotion(false);
      drawScene(ARCHETYPE_SOURCE);

      expect(getName()).toHaveTextContent("");
      expect(getStatus().dataset.shown).toBe("false");

      act(() => vi.advanceTimersByTime(5000));

      expect(getName()).toHaveTextContent("Miejski ogrodnik");
      expect(getStatus().dataset.shown).toBe("true");
    });
  });
});
