import { render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import type { QuizCatalogueOrientation } from "@/types/quiz-catalogue";
import { mockResizeObserver } from "@/utils/vitest/mockResizeObserver";

import { HomeHeroSampleSizer } from "../HomeHeroSample/HomeHeroSampleSizer/HomeHeroSampleSizer";
import { useFittingSampleOrientations } from "./useFittingSampleOrientations";

type Fitting = ReturnType<typeof useFittingSampleOrientations>;

const GREEN = { name: "Zielony postępowiec", imageUrl: "/a.png" };
const SHORT = { name: "Narodowiec", imageUrl: "/b.png" };
const LONG = { name: "Konserwatywna wolnościowczni", imageUrl: "/c.png" };
const ORIENTATIONS: QuizCatalogueOrientation[] = [GREEN, SHORT, LONG];

// The heights the browser lays the names out at, by name: two lines for the
// first example's, one for the short name and four for the long one.
const NARROW = { [GREEN.name]: 52, [SHORT.name]: 26, [LONG.name]: 104 };

// Every element reports the height of the name it lays out; the first
// example's name is the one in the flow.
const stubHeights = (heights: { current: Record<string, number> }) =>
  vi
    .spyOn(Element.prototype, "getBoundingClientRect")
    .mockImplementation(function (this: Element) {
      const element = this as HTMLElement;
      const name =
        element.dataset.sampleName ??
        (element.hasAttribute("data-sample-reference")
          ? element.textContent
          : null);

      return { height: heights.current[name ?? ""] ?? 0 } as DOMRect;
    });

const Probe = ({
  orientations,
  onDraw,
}: {
  orientations: readonly QuizCatalogueOrientation[];
  onDraw: (fitting: Fitting) => void;
}) => {
  const fitting = useFittingSampleOrientations(orientations);

  onDraw(fitting);

  return (
    <HomeHeroSampleSizer
      ref={fitting.ref}
      name={GREEN.name}
      names={fitting.names}
    />
  );
};

// Every result the hook gave, the latest last.
const renderFitting = (orientations = ORIENTATIONS) => {
  const results: Fitting[] = [];

  render(
    <Probe
      orientations={orientations}
      onDraw={(fitting) => results.push(fitting)}
    />,
  );

  return results;
};

const getShownNames = (results: Fitting[]) =>
  results.at(-1)?.orientations.map(({ name }) => name);

describe("useFittingSampleOrientations()", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  describe("given the identities of the quiz", () => {
    it("gives their names for the card to lay out", () => {
      const results = renderFitting();

      expect(results.at(-1)?.names).toEqual([
        GREEN.name,
        SHORT.name,
        LONG.name,
      ]);
    });
  });

  describe("before anything is measured", () => {
    it("rules out no identity", () => {
      const results = renderFitting();

      expect(results[0]?.orientations).toBe(ORIENTATIONS);
    });
  });

  describe("when a name takes more height than the first example's", () => {
    it("leaves that identity out", () => {
      stubHeights({ current: NARROW });

      const results = renderFitting();

      expect(getShownNames(results)).toEqual([GREEN.name, SHORT.name]);
    });

    it("keeps one that is taller only by the rounding of its lines", () => {
      stubHeights({ current: { ...NARROW, [LONG.name]: 52.8 } });

      const results = renderFitting();

      expect(getShownNames(results)).toEqual([
        GREEN.name,
        SHORT.name,
        LONG.name,
      ]);
    });
  });

  describe("when the names change size", () => {
    it("watches the first example's name and every name", () => {
      const { observers } = mockResizeObserver();

      renderFitting();

      expect(observers).toHaveLength(1);
      expect(observers[0]?.elements).toHaveLength(1 + ORIENTATIONS.length);
    });

    it("measures them again", () => {
      const heights = { current: NARROW };
      const { resize } = mockResizeObserver();

      stubHeights(heights);

      const results = renderFitting();

      expect(getShownNames(results)).toEqual([GREEN.name, SHORT.name]);

      heights.current = { [GREEN.name]: 26, [SHORT.name]: 26, [LONG.name]: 26 };
      resize(0);

      expect(getShownNames(results)).toEqual([
        GREEN.name,
        SHORT.name,
        LONG.name,
      ]);
    });

    it("keeps the same list when the same names fit", () => {
      const { resize } = mockResizeObserver();

      stubHeights({ current: NARROW });

      const results = renderFitting();
      const before = results.at(-1)?.orientations;

      resize(0);

      expect(results.at(-1)?.orientations).toBe(before);
    });
  });

  describe("given no identity", () => {
    it("measures nothing", () => {
      const measure = stubHeights({ current: NARROW });
      const results = renderFitting([]);

      expect(results.at(-1)?.orientations).toEqual([]);
      expect(measure).not.toHaveBeenCalled();
    });
  });
});
