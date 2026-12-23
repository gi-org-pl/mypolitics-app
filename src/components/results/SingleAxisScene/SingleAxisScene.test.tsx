import { fireEvent, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { SCENE_SINGLE_AXIS } from "@/utils/module-scene/sceneModules.fixtures";
import { renderScene } from "@/utils/vitest/module-scene/renderScene";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { SingleAxisScene } from "./SingleAxisScene";

const answer = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }));

const getLook = () => screen.getByTestId("orientation-chip").dataset.look;

describe("<SingleAxisScene />", () => {
  beforeEach(() => stubReducedMotion(true));

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  describe("given the person's own bar", () => {
    it("shows its percent under the title without its colour, and the rule", () => {
      renderScene(<SingleAxisScene module={SCENE_SINGLE_AXIS} />);

      expect(
        screen.getByRole("img", { name: "Życie w zieleni: 44%" }),
      ).toBeInTheDocument();
      expect(getLook()).toBe("neutral");
      expect(screen.getByRole("status")).toHaveTextContent(
        "Pasek pokazuje, jaka część możliwych punktów jest Twoja.",
      );
    });
  });

  describe("when an answer in favour is given", () => {
    it("fills the bar over the line and colours the title", () => {
      renderScene(<SingleAxisScene module={SCENE_SINGLE_AXIS} />);

      answer("Zdecydowanie za");

      expect(
        screen.getByRole("img", { name: "Życie w zieleni: 63%" }),
      ).toBeInTheDocument();
      expect(getLook()).toBe("emphasised");
      expect(screen.getByRole("status")).toHaveTextContent(
        "Wynik przekracza linię, więc nazwa nabiera koloru.",
      );
      expect(screen.getByTestId("point-throw").children).toHaveLength(2);
    });
  });

  describe("when the way back is taken", () => {
    it("shows the result again", () => {
      const { goBack } = renderScene(
        <SingleAxisScene module={SCENE_SINGLE_AXIS} />,
      );

      answer("Zdecydowanie za");
      goBack();

      expect(
        screen.getByRole("img", { name: "Życie w zieleni: 44%" }),
      ).toBeInTheDocument();
    });
  });

  describe("given an orientation without a name", () => {
    it("goes under a neutral word", () => {
      const { orientation } = SCENE_SINGLE_AXIS.entry;

      renderScene(
        <SingleAxisScene
          module={{
            ...SCENE_SINGLE_AXIS,
            entry: {
              ...SCENE_SINGLE_AXIS.entry,
              orientation: { ...orientation, name: "" },
            },
          }}
        />,
      );

      expect(screen.getByText("44%")).toBeInTheDocument();
      expect(screen.getByText("„Wynik” to coś dla mnie.")).toBeInTheDocument();
    });
  });
});
