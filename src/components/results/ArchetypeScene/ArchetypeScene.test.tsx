import { fireEvent, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { SCENE_ARCHETYPE } from "@/utils/module-scene/sceneModules.fixtures";
import { renderScene } from "@/utils/vitest/module-scene/renderScene";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { ArchetypeScene } from "./ArchetypeScene";

const answer = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }));

const getBand = () => screen.getByTestId("match-portrait").dataset.band;

describe("<ArchetypeScene />", () => {
  beforeEach(() => stubReducedMotion(true));

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  describe("given the person's own result", () => {
    it("shows the closest identity with its percent, and the rule", () => {
      renderScene(<ArchetypeScene module={SCENE_ARCHETYPE} />);

      expect(
        screen.getByRole("img", { name: "Miejski ogrodnik: 68%" }),
      ).toBeInTheDocument();
      expect(screen.getByTestId("archetype-toy-name")).toHaveTextContent(
        "Miejski ogrodnik",
      );
      expect(getBand()).toBe("partial");
      expect(screen.getByRole("status")).toHaveTextContent(
        "Im więcej wspólnych odpowiedzi, tym bliższe dopasowanie.",
      );
    });
  });

  describe("when shared answers bring it to a match", () => {
    it("celebrates and says so", () => {
      renderScene(<ArchetypeScene module={SCENE_ARCHETYPE} />);

      answer("Zdecydowanie za");
      expect(getBand()).toBe("partial");
      answer("Zdecydowanie za");

      expect(getBand()).toBe("match");
      expect(screen.getByRole("status")).toHaveTextContent(
        "Od 80% to już pełne dopasowanie.",
      );
    });
  });

  describe("when other answers take it below a partial match", () => {
    it("names nobody, and the way back brings the character again", () => {
      const { goBack } = renderScene(
        <ArchetypeScene module={SCENE_ARCHETYPE} />,
      );

      answer("Zdecydowanie przeciw");

      expect(getBand()).toBe("none");
      expect(screen.getByTestId("archetype-toy-name")).toHaveTextContent(
        "Brak dopasowania",
      );

      goBack();

      expect(screen.getByTestId("archetype-toy-name")).toHaveTextContent(
        "Miejski ogrodnik",
      );
    });

    it("names the closest one all the same where the module is set to", () => {
      renderScene(
        <ArchetypeScene module={{ ...SCENE_ARCHETYPE, lowMatch: "named" }} />,
      );

      answer("Zdecydowanie przeciw");

      expect(getBand()).toBe("none");
      expect(screen.getByTestId("archetype-toy-name")).toHaveTextContent(
        "Miejski ogrodnik",
      );
    });
  });

  describe("given a result right under a partial match", () => {
    it("names nobody, as the card does", () => {
      const [entry] = SCENE_ARCHETYPE.entries;

      renderScene(
        <ArchetypeScene
          module={{
            ...SCENE_ARCHETYPE,
            entries: [{ ...entry, value: 49.505 }],
          }}
        />,
      );

      expect(getBand()).toBe("none");
      expect(screen.getByTestId("archetype-toy-name")).toHaveTextContent(
        "Brak dopasowania",
      );
      expect(screen.queryByText(/49[.,]/)).not.toBeInTheDocument();
    });
  });

  describe("given an identity without a name", () => {
    it("goes under a neutral word", () => {
      const [{ orientation }] = SCENE_ARCHETYPE.entries;

      renderScene(
        <ArchetypeScene
          module={{
            ...SCENE_ARCHETYPE,
            entries: [{ orientation: { ...orientation, name: "" }, value: 60 }],
          }}
        />,
      );

      expect(
        screen.getByRole("img", { name: "Wynik: 60%" }),
      ).toBeInTheDocument();
    });
  });
});
