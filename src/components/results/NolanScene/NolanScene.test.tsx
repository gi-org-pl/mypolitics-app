import { fireEvent, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { SCENE_COMPASS } from "@/utils/module-scene/sceneModules.fixtures";
import { renderScene } from "@/utils/vitest/module-scene/renderScene";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { NolanScene } from "./NolanScene";

const press = (name: string, times = 1) => {
  for (let count = 0; count < times; count += 1)
    fireEvent.click(screen.getByRole("button", { name }));
};

const getPlace = () =>
  screen.getByRole("slider").getAttribute("aria-valuetext");

describe("<NolanScene />", () => {
  beforeEach(() => stubReducedMotion(true));

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  describe("given the person's own compass", () => {
    it("stands at their result, with its quadrant, percents and the rule", () => {
      renderScene(<NolanScene module={SCENE_COMPASS} />);

      expect(getPlace()).toBe(
        "Miasto kompaktowe. Ulice: -0.55, Zabudowa: 0.28",
      );
      expect(screen.getByText("78%")).toBeInTheDocument();
      expect(screen.getByRole("status")).toHaveTextContent(
        "Każda odpowiedź przesuwa punkt.",
      );
      expect(screen.queryByTestId("own-place")).not.toBeInTheDocument();
    });
  });

  describe("given a compass whose sides are read separately", () => {
    it("draws each side with its own percent", () => {
      renderScene(
        <NolanScene module={{ ...SCENE_COMPASS, axisScale: "separate" }} />,
      );

      expect(screen.getByText("76%")).toBeInTheDocument();
      expect(screen.getByText("21%")).toBeInTheDocument();
    });
  });

  describe("when the point is pushed over the middle", () => {
    it("names the next quadrant, moves the axis and marks where the result was", () => {
      renderScene(<NolanScene module={SCENE_COMPASS} />);

      press("Przesuń w stronę: Ruch samochodowy", 5);

      expect(getPlace()).toBe("Metropolia. Ulice: 0.45, Zabudowa: 0.28");
      expect(screen.getByTestId("nolan-scene-title")).toHaveTextContent(
        "Metropolia",
      );
      expect(screen.getByText("73%")).toBeInTheDocument();
      expect(screen.getByRole("status")).toHaveTextContent(
        "Im dalej od środka, tym wyraźniejszy wynik.",
      );
      expect(screen.getByTestId("own-place")).toBeInTheDocument();
    });

    it("says what an edge of the map means", () => {
      renderScene(<NolanScene module={SCENE_COMPASS} />);

      press("Przesuń w stronę: Wysoka zabudowa", 5);

      expect(getPlace()).toBe(
        "Miasto pięciu minut. Ulice: -0.55, Zabudowa: 1.0",
      );
      expect(screen.getByRole("status")).toHaveTextContent(
        "Na skraju jedna strona ma prawie wszystko.",
      );
    });
  });

  describe("when the way back is taken", () => {
    it("stands at the result again", () => {
      const { goBack } = renderScene(<NolanScene module={SCENE_COMPASS} />);

      press("Przesuń w stronę: Niska zabudowa");
      goBack();

      expect(getPlace()).toBe(
        "Miasto kompaktowe. Ulice: -0.55, Zabudowa: 0.28",
      );
      expect(screen.queryByTestId("own-place")).not.toBeInTheDocument();
    });
  });

  describe("given percents that fall between two whole ones", () => {
    it("writes them as the card does, on an axis the point was not moved along", () => {
      const { horizontal, vertical } = SCENE_COMPASS;

      renderScene(
        <NolanScene
          module={{
            ...SCENE_COMPASS,
            horizontal: {
              ...horizontal,
              start: { ...horizontal.start, value: 50 },
              end: { ...horizontal.end, value: (23 / 40) * 100 },
            },
            vertical: {
              ...vertical,
              start: { ...vertical.start, value: 30 },
              end: { ...vertical.end, value: 80 },
            },
          }}
        />,
      );

      expect(screen.getByText("53%")).toBeInTheDocument();

      press("Przesuń w stronę: Wysoka zabudowa");
      expect(screen.queryByText("73%")).not.toBeInTheDocument();
      expect(screen.getByText("53%")).toBeInTheDocument();
    });
  });

  describe("when the point is let go over the backdrop", () => {
    beforeEach(() => {
      vi.useFakeTimers();
      Object.defineProperty(Element.prototype, "setPointerCapture", {
        configurable: true,
        value: vi.fn(),
      });
    });

    afterEach(() => {
      vi.useRealTimers();
      Reflect.deleteProperty(Element.prototype, "setPointerCapture");
    });

    it("keeps the dialog, which a press of the backdrop closes", () => {
      const onClose = vi.fn();

      renderScene(<NolanScene module={SCENE_COMPASS} />, undefined, onClose);

      const handle = screen.getByRole("slider");
      const backdrop = screen.getByRole("dialog").parentElement as HTMLElement;

      fireEvent.pointerDown(handle, { pointerId: 1 });
      fireEvent.pointerUp(handle, { pointerId: 1 });
      fireEvent.click(backdrop);
      expect(onClose).not.toHaveBeenCalled();

      vi.runAllTimers();
      fireEvent.click(backdrop);
      expect(onClose).toHaveBeenCalledTimes(1);
    });
  });

  describe("given a compass without a result", () => {
    it("draws no point, which would be made up", () => {
      const { horizontal } = SCENE_COMPASS;

      renderScene(
        <NolanScene
          module={{
            ...SCENE_COMPASS,
            horizontal: {
              ...horizontal,
              start: { ...horizontal.start, value: undefined },
            },
          }}
        />,
      );

      expect(screen.queryByRole("slider")).not.toBeInTheDocument();
    });
  });
});
