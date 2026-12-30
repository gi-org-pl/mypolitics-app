import { screen } from "@testing-library/react";
import { createRef } from "react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { HomeHeroSample } from "./HomeHeroSample";
import type { HomeHeroSampleEntry } from "./HomeHeroSample.types";

const GREEN = {
  name: "Zielony postępowiec",
  imageUrl: "/zielony-postepowiec-m.png",
};
const LIBERTARIAN = {
  name: "Demokratyczny libertarianin",
  imageUrl: "/libertarianin-m.png",
};
const NAMES = [GREEN.name, LIBERTARIAN.name];
const STILL: HomeHeroSampleEntry[] = [
  { id: 0, orientation: GREEN, confidence: 87, motion: "none" },
];
const SLIDING: HomeHeroSampleEntry[] = [
  { id: 0, orientation: GREEN, confidence: 87, motion: "leave" },
  { id: 1, orientation: LIBERTARIAN, confidence: 64, motion: "enter" },
];

const renderSample = (
  examples = STILL,
  { confidence = 87 }: { confidence?: number } = {},
) =>
  renderWithI18n(
    <HomeHeroSample
      orientation={GREEN}
      confidence={confidence}
      examples={examples}
      names={NAMES}
    />,
  );

describe("<HomeHeroSample />", () => {
  describe("given one example", () => {
    it("draws it", () => {
      renderSample();

      expect(screen.getByTestId("home-hero-sample-name")).toHaveTextContent(
        "Zielony postępowiec",
      );
      expect(screen.getByTestId("home-hero-sample-bar")).toHaveStyle({
        width: "87%",
      });
    });

    it("is announced as an example, with no visible label", () => {
      renderSample();

      expect(
        screen.getByRole("figure", { name: "Przykładowy wynik" }),
      ).toBeInTheDocument();
      expect(screen.queryByText("Przykładowy wynik")).not.toBeInTheDocument();
    });

    it("keeps what it draws within its edges", () => {
      renderSample();

      expect(screen.getByRole("figure")).toHaveClass(
        "overflow-hidden",
        "@container",
      );
    });

    it("gives the names more room on the narrowest phones, the measured ones as much as the drawn one", () => {
      renderSample();

      expect(screen.getByRole("figure")).toHaveClass("p-5", "max-[360px]:p-4");
      for (const id of ["home-hero-sample-example", "home-hero-sample-sizer"]) {
        expect(screen.getByTestId(id)).toHaveClass(
          "gap-4",
          "max-[360px]:gap-2",
        );
      }
    });

    it("keeps the height of the example assistive technology hears, laying out every name to measure", () => {
      const sizerRef = createRef<HTMLDivElement>();

      renderWithI18n(
        <HomeHeroSample
          orientation={GREEN}
          confidence={87}
          examples={SLIDING}
          names={NAMES}
          sizerRef={sizerRef}
        />,
      );

      const sizer = screen.getByTestId("home-hero-sample-sizer");

      expect(sizer).toContainElement(sizerRef.current);
      expect(
        sizerRef.current?.querySelector("[data-sample-reference]"),
      ).toHaveTextContent("Zielony postępowiec");
      expect(
        sizerRef.current?.querySelectorAll("[data-sample-name]"),
      ).toHaveLength(NAMES.length);
    });
  });

  describe("given one example replacing another", () => {
    it("draws both, the leaving one first", () => {
      renderSample(SLIDING);

      expect(
        screen
          .getAllByTestId("home-hero-sample-example")
          .map((example) => example.dataset.motion),
      ).toEqual(["leave", "enter"]);
      expect(
        screen
          .getAllByTestId("home-hero-sample-name")
          .map((name) => name.textContent),
      ).toEqual(["Zielony postępowiec", "Demokratyczny libertarianin"]);
    });

    it("gives assistive technology the same example as before", () => {
      renderSample(SLIDING);

      const figure = screen.getByRole("figure", { name: "Przykładowy wynik" });
      const drawn = figure.firstElementChild;

      expect(drawn).toHaveAttribute("aria-hidden", "true");
      expect(screen.getByText("87% pewności")).toHaveClass("sr-only");
      expect(
        screen
          .getAllByText("Zielony postępowiec")
          .filter((element) => element.classList.contains("sr-only")),
      ).toHaveLength(1);
    });
  });

  describe("given a confidence outside 0-100", () => {
    it("tells assistive technology a percentage within 0-100", () => {
      renderSample(STILL, { confidence: 120.4 });

      expect(screen.getByText("100% pewności")).toBeInTheDocument();
    });
  });
});
