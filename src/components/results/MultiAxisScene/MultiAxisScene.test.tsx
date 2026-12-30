import { act, fireEvent, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  MULTI_AXIS_SOURCE,
  OTHER_MULTI_AXIS_SOURCE,
  SOURCE_MANY_AXES,
  SOURCE_MULTI_AXIS,
  UNANSWERED_MULTI_AXIS_SOURCE,
} from "@/utils/module-scene/multiAxisSource.fixtures";
import {
  type ResultSource,
  ResultSourceContext,
} from "@/utils/module-scene/resultSourceContext";
import { renderScene } from "@/utils/vitest/module-scene/renderScene";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { MultiAxisScene } from "./MultiAxisScene";

const [transport, greenery] = SOURCE_MULTI_AXIS.groups;

const drawScene = (
  source: ResultSource | null = MULTI_AXIS_SOURCE,
  groups = SOURCE_MULTI_AXIS.groups,
) =>
  renderScene(
    <ResultSourceContext value={source}>
      <MultiAxisScene module={{ ...SOURCE_MULTI_AXIS, groups }} />
    </ResultSourceContext>,
  );

const pick = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }));

const queryPicker = (name = "Osie") => screen.queryByRole("group", { name });

const getChoices = () =>
  within(screen.getByRole("group", { name: "Osie" }))
    .getAllByRole("button")
    .map(({ textContent }) => textContent);

const getBar = () =>
  within(screen.getByTestId("scene-stage"))
    .getByRole("img", { name: /%/ })
    .getAttribute("aria-label");

const getStatus = () => screen.getByRole("status");

const getTitles = () =>
  screen
    .queryAllByRole("heading", { level: 3 })
    .map(({ textContent }) => textContent);

describe("<MultiAxisScene />", () => {
  beforeEach(() => stubReducedMotion(true));

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  describe("given the person's own result", () => {
    it("explains the first axis, with the answers of that axis alone", () => {
      drawScene();

      expect(getChoices()).toEqual(["Transport", "Zieleń", "Zabudowa"]);
      expect(screen.getByRole("button", { name: "Transport" })).toHaveAttribute(
        "aria-pressed",
        "true",
      );
      expect(getBar()).toBe("Autobus: 29%, Samochód: 71%");
      expect(getStatus()).toHaveTextContent("Przewaga: Samochód");
      expect(getTitles()).toEqual([
        "Punkty dla: Samochód 3 odpowiedzi",
        "Punkty dla: Autobus 1 odpowiedź",
        "Bez punktów 1 odpowiedź",
      ]);
    });
  });

  describe("when another axis is picked", () => {
    it("shows its bar, its verdict and its answers", () => {
      drawScene();
      pick("Zieleń");

      expect(getBar()).toBe("Parki: 82%, Parkingi: 18%");
      expect(getStatus()).toHaveTextContent("Przewaga: Parki");
      expect(getTitles()[0]).toBe("Punkty dla: Parki 2 odpowiedzi");
      expect(
        screen.queryByText("Buspas jest ważniejszy niż drugi pas dla aut."),
      ).not.toBeInTheDocument();
    });
  });

  describe("given a group of several axes", () => {
    it("calls each of them by its sides", () => {
      drawScene(MULTI_AXIS_SOURCE, SOURCE_MANY_AXES.groups);

      expect(getChoices()).toEqual([
        "Autobus / Samochód",
        "Drogi rowerowe / Szersze jezdnie",
        "Darmowe przejazdy / Droższe bilety",
        "Parki / Parkingi",
        "Dzikie brzegi / Bulwary",
        "Kamienice / Wieżowce",
        "Mieszkania komunalne / Mieszkania własnościowe",
        "Kultura",
      ]);
    });
  });

  describe("given a result whose answers are not shown", () => {
    it.each([
      ["somebody else's", OTHER_MULTI_AXIS_SOURCE],
      ["saved without answers", UNANSWERED_MULTI_AXIS_SOURCE],
      ["an example", null],
    ])("keeps the choice of the axis, and lists none: %s", (_, source) => {
      drawScene(source);
      pick("Zieleń");

      expect(getBar()).toBe("Parki: 82%, Parkingi: 18%");
      expect(getTitles()).toEqual([]);
    });
  });

  describe("given one axis with percents", () => {
    it("has no axis to pick, only the sides of the one", () => {
      const [axis] = transport.axes;

      drawScene(MULTI_AXIS_SOURCE, [
        {
          ...transport,
          axes: [{ ...axis, end: { ...axis.end, value: undefined } }],
        },
        greenery,
      ]);

      expect(getBar()).toBe("Parki: 82%, Parkingi: 18%");
      expect(queryPicker()).not.toBeInTheDocument();
      expect(queryPicker("Strony osi")).toBeInTheDocument();
    });
  });

  describe("given the points still fly", () => {
    it("plays the bar of each picked axis from its middle, and then says it", () => {
      vi.useFakeTimers();
      stubReducedMotion(false);
      drawScene();

      const look = () => [getBar(), getStatus().dataset.shown];

      expect(look()).toEqual(["Autobus: 50%, Samochód: 50%", "false"]);

      act(() => vi.advanceTimersByTime(3000));
      expect(look()).toEqual(["Autobus: 29%, Samochód: 71%", "true"]);

      pick("Zieleń");
      expect(look()).toEqual(["Parki: 50%, Parkingi: 50%", "false"]);

      act(() => vi.advanceTimersByTime(3000));
      expect(look()).toEqual(["Parki: 82%, Parkingi: 18%", "true"]);
    });
  });
});
