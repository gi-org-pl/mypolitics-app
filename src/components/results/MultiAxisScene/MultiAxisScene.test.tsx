import { fireEvent, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { SCENE_MULTI_AXIS } from "@/utils/module-scene/sceneModules.fixtures";
import { renderScene } from "@/utils/vitest/module-scene/renderScene";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { MultiAxisScene } from "./MultiAxisScene";

const answer = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }));

const getBars = () =>
  screen.getAllByRole("img").map((bar) => bar.getAttribute("aria-label"));

const OWN_BARS = [
  "Autobus: 36%, Samochód: 64%",
  "Parki: 75%, Parkingi: 25%",
  "Kamienice: 57%, Wieżowce: 43%",
];

describe("<MultiAxisScene />", () => {
  beforeEach(() => stubReducedMotion(true));

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  describe("given the person's own axes", () => {
    it("draws one of each group with its percents, and the rule", () => {
      renderScene(<MultiAxisScene module={SCENE_MULTI_AXIS} />);

      expect(getBars()).toEqual(OWN_BARS);
      expect(screen.getByRole("status")).toHaveTextContent(
        "Każda oś ma swoje pytania.",
      );
    });
  });

  describe("given axes read separately", () => {
    it("draws each side with its own percent", () => {
      renderScene(
        <MultiAxisScene
          module={{ ...SCENE_MULTI_AXIS, axisScale: "separate" }}
        />,
      );

      expect(getBars()[0]).toBe("Autobus: 38%, Samochód: 69%");
    });
  });

  describe("when statements are answered", () => {
    it("moves one axis at a time and says which", () => {
      renderScene(<MultiAxisScene module={SCENE_MULTI_AXIS} />);

      answer("Zdecydowanie za");

      expect(getBars()).toEqual([
        "Autobus: 46%, Samochód: 54%",
        ...OWN_BARS.slice(1),
      ]);
      expect(screen.getByRole("status")).toHaveTextContent(
        "Ta odpowiedź dotyczy tylko osi „Transport”.",
      );
      expect(screen.getByTestId("point-throw").children).toHaveLength(2);

      answer("Zdecydowanie za");

      expect(getBars()).toEqual([
        "Autobus: 46%, Samochód: 54%",
        "Parki: 60%, Parkingi: 40%",
        OWN_BARS[2],
      ]);
      expect(screen.getByRole("status")).toHaveTextContent(
        "Ta odpowiedź dotyczy tylko osi „Zieleń”.",
      );
    });
  });

  describe("when the way back is taken", () => {
    it("shows the results again", () => {
      const { goBack } = renderScene(
        <MultiAxisScene module={SCENE_MULTI_AXIS} />,
      );

      answer("Zdecydowanie za");
      goBack();

      expect(getBars()).toEqual(OWN_BARS);
    });
  });

  describe("given an axis without a result", () => {
    it("leaves it out", () => {
      const [group, ...groups] = SCENE_MULTI_AXIS.groups;
      const [axis] = group.axes;

      renderScene(
        <MultiAxisScene
          module={{
            ...SCENE_MULTI_AXIS,
            groups: [
              {
                ...group,
                axes: [{ ...axis, end: { ...axis.end, value: undefined } }],
              },
              ...groups,
            ],
          }}
        />,
      );

      expect(getBars()).toEqual(OWN_BARS.slice(1));
    });
  });
});
