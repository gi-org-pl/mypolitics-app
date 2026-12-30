import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  AXIS_LINE_BACKGROUND_CLASS_NAME,
  AXIS_LINE_BORDER_CLASS_NAME,
} from "@/constants/axis";
import { GLYPH_ADDRESS, PORTRAIT_ADDRESS } from "@/constants/image.fixtures";
import { FILL_CLASS_NAME, MOVE_CLASS_NAME } from "@/constants/motion";
import type { AxisComparisonEntry, AxisEntry } from "@/types/axis";
import type { Orientation } from "@/types/orientation";
import { AVATAR_IDENTITIES } from "@/utils/avatar/config/avatarIdentities.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { UniversalAxis } from "./UniversalAxis";

const orientationA: Orientation = {
  id: "a",
  type: "ideology",
  name: "Orientation A",
  imageUrl: "https://example.com/a.png",
  color: "#59b6a6",
};

const orientationB: Orientation = {
  id: "b",
  type: "ideology",
  name: "Orientation B",
  imageUrl: "https://example.com/b.png",
  color: "#bc831a",
};

const friend: Orientation = {
  id: "friend",
  type: "person",
  name: "Ania",
  imageUrl: "https://example.com/ania.png",
  color: "#004554",
};

const entryA = (value: number): AxisEntry => ({
  orientation: orientationA,
  value,
});

const entryB = (value: number): AxisEntry => ({
  orientation: orientationB,
  value,
});

const friendEntry = (
  value: number,
  endValue = 100 - value,
): AxisComparisonEntry => ({
  orientation: friend,
  value,
  endValue,
});

describe("<UniversalAxis />", () => {
  describe("given no entries", () => {
    it("renders an empty track with no caps and no values", () => {
      renderWithI18n(<UniversalAxis />);

      expect(screen.getByTestId("universal-axis-track")).toBeInTheDocument();
      expect(screen.getByTestId("universal-axis-socket")).toBeInTheDocument();
      expect(screen.queryByTestId(/universal-axis-cap/)).toBeNull();
      expect(screen.queryByTestId(/universal-axis-fill/)).toBeNull();
      expect(screen.queryByText(/%/)).toBeNull();
    });

    it("still renders the marker", () => {
      renderWithI18n(<UniversalAxis />);

      expect(
        screen
          .getByTestId("universal-axis-marker")
          .style.getPropertyValue("--axis-position"),
      ).toBe("50%");
    });
  });

  describe("given only a start entry", () => {
    it("renders one cap on the left and a fill from the left", () => {
      renderWithI18n(<UniversalAxis start={entryA(25)} />);

      expect(screen.getByTestId("universal-axis-cap-start")).toHaveClass(
        "left-0",
      );
      expect(screen.queryByTestId("universal-axis-cap-end")).toBeNull();
      expect(screen.getByTestId("universal-axis-fill-start")).toHaveClass(
        "left-0",
      );
      expect(screen.getByTestId("universal-axis-fill-start")).toHaveStyle({
        width: "25%",
      });
      expect(screen.getByText("25%")).toBeInTheDocument();
    });

    it("rounds the free right end of the track", () => {
      renderWithI18n(<UniversalAxis start={entryA(25)} />);

      expect(screen.getByTestId("universal-axis-track")).toHaveClass(
        "left-5",
        "right-0",
        "rounded-r-full",
      );
    });

    it("outlines the cap in the opaque colour of the track border, not in a shade of its own colour", () => {
      renderWithI18n(<UniversalAxis start={entryA(25)} />);

      const cap = screen.getByTestId("universal-axis-cap-start");

      expect(cap).toHaveClass("border", AXIS_LINE_BORDER_CLASS_NAME);
      expect(cap).not.toHaveClass("border-gi-primary/30");
    });
  });

  describe("given only an end entry", () => {
    it("renders one cap on the right and a fill from the right", () => {
      renderWithI18n(<UniversalAxis end={entryB(25)} />);

      expect(screen.getByTestId("universal-axis-cap-end")).toHaveClass(
        "right-0",
      );
      expect(screen.queryByTestId("universal-axis-cap-start")).toBeNull();
      expect(screen.getByTestId("universal-axis-fill-end")).toHaveClass(
        "right-0",
      );
      expect(screen.getByTestId("universal-axis-track")).toHaveClass(
        "left-0",
        "right-5",
        "rounded-l-full",
      );
    });

    it("outlines the cap in the opaque colour of the track border", () => {
      renderWithI18n(<UniversalAxis end={entryB(25)} />);

      const cap = screen.getByTestId("universal-axis-cap-end");

      expect(cap).toHaveClass("border", AXIS_LINE_BORDER_CLASS_NAME);
      expect(cap).not.toHaveClass("border-gi-primary/30");
    });
  });

  describe("given both entries", () => {
    it("renders both caps and both fills", () => {
      renderWithI18n(<UniversalAxis start={entryA(69)} end={entryB(31)} />);

      expect(
        screen.getByTestId("universal-axis-cap-start"),
      ).toBeInTheDocument();
      expect(screen.getByTestId("universal-axis-cap-end")).toBeInTheDocument();
      expect(screen.getByTestId("universal-axis-fill-start")).toHaveStyle({
        width: "69%",
      });
      expect(screen.getByTestId("universal-axis-fill-end")).toHaveStyle({
        width: "31%",
      });
      expect(screen.getByText("69%")).toBeInTheDocument();
      expect(screen.getByText("31%")).toBeInTheDocument();
    });

    it("draws both caps without a border", () => {
      renderWithI18n(<UniversalAxis start={entryA(69)} end={entryB(31)} />);

      for (const side of ["start", "end"]) {
        const cap = screen.getByTestId(`universal-axis-cap-${side}`);

        expect(cap).not.toHaveClass("border");
        expect(cap).not.toHaveClass("border-gi-primary/30");
        expect(cap).not.toHaveClass(AXIS_LINE_BORDER_CLASS_NAME);
      }
    });

    it("hides the value of a side below its threshold", () => {
      renderWithI18n(<UniversalAxis start={entryA(88)} end={entryB(12)} />);

      expect(screen.getByText("88%")).toBeInTheDocument();
      expect(screen.queryByText("12%")).toBeNull();
    });
  });

  describe("given a small one-sided value", () => {
    it("writes the value after the fill in the orientation colour", () => {
      renderWithI18n(<UniversalAxis start={entryA(5)} />);

      const value = screen.getByTestId("universal-axis-value-start");

      expect(value).toHaveTextContent("5%");
      expect(value).toHaveClass("text-(--axis-color)");
      expect(value.style.getPropertyValue("--axis-color")).toBe("#59b6a6");
      expect(value).toHaveClass(
        "left-[max(calc(var(--axis-position)+4px),16px)]",
      );
      expect(value.style.getPropertyValue("--axis-position")).toBe("5%");
    });

    it("writes the value after an end fill from the right", () => {
      renderWithI18n(<UniversalAxis end={entryB(5)} />);

      const value = screen.getByTestId("universal-axis-value-end");

      expect(value).toHaveClass(
        "right-[max(calc(var(--axis-position)+4px),16px)]",
      );
      expect(value.style.getPropertyValue("--axis-position")).toBe("5%");
    });
  });

  describe("given showLabels", () => {
    it("renders each orientation name under its own cap", () => {
      renderWithI18n(
        <UniversalAxis start={entryA(69)} end={entryB(31)} showLabels />,
      );

      expect(screen.getByText("Orientation A")).toHaveClass("col-start-1");
      expect(screen.getByText("Orientation B")).toHaveClass(
        "col-start-2",
        "text-right",
      );
    });

    it("wraps a long name in its half of the row instead of cutting it", () => {
      renderWithI18n(
        <UniversalAxis start={entryA(69)} end={entryB(31)} showLabels />,
      );

      expect(screen.getByTestId("universal-axis-labels")).toHaveClass(
        "grid",
        "grid-cols-2",
      );

      for (const name of ["Orientation A", "Orientation B"]) {
        expect(screen.getByText(name)).toHaveClass(
          "min-w-0",
          "wrap-break-word",
          "leading-3.5",
          "-my-px",
        );
        expect(screen.getByText(name)).not.toHaveClass("truncate");
      }
    });

    it("gives the name of a bar with one side the whole row", () => {
      renderWithI18n(<UniversalAxis start={entryA(69)} showLabels />);

      expect(screen.getByText("Orientation A")).toHaveClass("only:col-span-2");
    });

    it("keeps the row at least one line high when the names are present", () => {
      renderWithI18n(
        <UniversalAxis start={entryA(69)} end={entryB(31)} showLabels />,
      );

      expect(screen.getByTestId("universal-axis-labels")).toHaveClass(
        "min-h-3",
        "leading-none",
      );
    });

    it("reserves the label row when a name is missing", () => {
      renderWithI18n(<UniversalAxis showLabels />);

      const labels = screen.getByTestId("universal-axis-labels");

      expect(labels).toHaveClass("min-h-3");
      expect(labels).toBeEmptyDOMElement();
    });

    it("renders no label row by default", () => {
      renderWithI18n(<UniversalAxis start={entryA(25)} />);

      expect(screen.queryByTestId("universal-axis-labels")).toBeNull();
    });
  });

  describe("given an orientation without a name", () => {
    it("keeps the label row reserved", () => {
      renderWithI18n(
        <UniversalAxis
          start={{
            orientation: { ...orientationA, name: undefined },
            value: 69,
          }}
          showLabels
        />,
      );

      const labels = screen.getByTestId("universal-axis-labels");

      expect(labels).toHaveClass("min-h-3");
      expect(labels).toHaveTextContent("");
    });

    it("describes the bar by its value alone", () => {
      renderWithI18n(
        <UniversalAxis
          start={{
            orientation: { ...orientationA, name: undefined },
            value: 69,
          }}
        />,
      );

      expect(screen.getByRole("img")).toHaveAccessibleName(": 69%");
    });
  });

  describe("given marker is false", () => {
    it("does not render the marker", () => {
      renderWithI18n(<UniversalAxis start={entryA(25)} marker={false} />);

      expect(screen.queryByTestId("universal-axis-marker")).toBeNull();
    });
  });

  describe("given a custom marker", () => {
    it("renders the marker at the given position", () => {
      renderWithI18n(<UniversalAxis start={entryA(25)} marker={75} />);

      expect(
        screen
          .getByTestId("universal-axis-marker")
          .style.getPropertyValue("--axis-position"),
      ).toBe("75%");
    });

    it("draws the marker in the opaque colour of the track border, so that a fill under it does not change it", () => {
      renderWithI18n(<UniversalAxis start={entryA(90)} marker={75} />);

      const marker = screen.getByTestId("universal-axis-marker");

      expect(marker).toHaveClass("w-px", AXIS_LINE_BACKGROUND_CLASS_NAME);
      expect(marker).not.toHaveClass("bg-gi-primary/30");
    });
  });

  describe("given a comparison", () => {
    it("renders the hatched band and the other side image", () => {
      renderWithI18n(
        <UniversalAxis
          start={entryA(25)}
          comparison={{ orientation: orientationB, value: 77 }}
        />,
      );

      const band = screen.getByTestId("universal-axis-band");

      expect(band).toHaveStyle({ left: "25%", width: "52%" });
      expect(
        screen
          .getByTestId("universal-axis-comparison-image")
          .querySelector("img"),
      ).toHaveAttribute("src", "https://example.com/b.png");
      expect(
        screen
          .getByTestId("universal-axis-comparison-image")
          .parentElement?.style.getPropertyValue("--axis-position"),
      ).toBe("77%");
    });

    it("draws a friend as the person glyph on their tint, not their image", () => {
      renderWithI18n(
        <UniversalAxis start={entryA(25)} comparison={friendEntry(77)} />,
      );

      const image = screen.getByTestId("universal-axis-comparison-image");

      expect(image.querySelector("img")).toBeNull();
      expect(image).toHaveClass("bg-(--axis-color)", "text-gi-primary");
      expect(image).toHaveStyle({ "--axis-color": "#004554" });
      expect(
        image.parentElement?.style.getPropertyValue("--axis-position"),
      ).toBe("77%");
    });

    it("draws the other side image above everything else", () => {
      const { container } = renderWithI18n(
        <UniversalAxis start={entryA(25)} comparison={friendEntry(77)} />,
      );

      const testIds = [
        ...container.querySelectorAll("[data-testid^='universal-axis-']"),
      ].map((element) => element.getAttribute("data-testid"));

      expect(testIds.indexOf("universal-axis-fill-start")).toBeLessThan(
        testIds.indexOf("universal-axis-marker"),
      );
      expect(testIds.indexOf("universal-axis-marker")).toBeLessThan(
        testIds.indexOf("universal-axis-band"),
      );
      expect(testIds.indexOf("universal-axis-band")).toBeLessThan(
        testIds.indexOf("universal-axis-comparison-image"),
      );
      expect(testIds.at(-1)).toBe("universal-axis-comparison-image");
    });

    it("renders no band when the values are equal", () => {
      renderWithI18n(
        <UniversalAxis start={entryA(40)} comparison={friendEntry(40)} />,
      );

      expect(screen.queryByTestId("universal-axis-band")).toBeNull();
      expect(
        screen.getByTestId("universal-axis-comparison-image"),
      ).toBeInTheDocument();
    });

    it("hatches the whole track when the taker has no entry", () => {
      renderWithI18n(<UniversalAxis comparison={friendEntry(60)} />);

      expect(screen.getByTestId("universal-axis-band")).toHaveStyle({
        left: "0%",
        width: "100%",
      });
    });

    it("renders a colour-only image when the other side has no image", () => {
      renderWithI18n(
        <UniversalAxis
          start={entryA(25)}
          comparison={{
            orientation: { ...friend, imageUrl: undefined, color: undefined },
            value: 60,
          }}
        />,
      );

      const image = screen.getByTestId("universal-axis-comparison-image");

      expect(image.querySelector("img")).toBeNull();
      expect(image).toHaveClass("bg-gi-dark-gray");
    });

    it("writes the taker's value in the fill when the other party is clear of it", () => {
      renderWithI18n(
        <UniversalAxis start={entryA(25)} comparison={friendEntry(77)} />,
      );

      expect(screen.getByTestId("universal-axis-fill-start")).toHaveTextContent(
        "25%",
      );
    });

    it("writes the value next to a band that lies over the fill", () => {
      renderWithI18n(
        <UniversalAxis start={entryA(80)} comparison={friendEntry(45)} />,
      );

      expect(screen.getByTestId("universal-axis-band")).toHaveStyle({
        left: "45%",
        width: "35%",
      });
      expect(screen.getByTestId("universal-axis-fill-start")).toHaveTextContent(
        "80%",
      );
    });

    it("writes no value when the other party is close to the cap, and keeps it in the description", () => {
      renderWithI18n(
        <UniversalAxis start={entryA(80)} comparison={friendEntry(3)} />,
      );

      expect(screen.queryByText("80%")).toBeNull();
      expect(screen.getByRole("img")).toHaveAccessibleName(
        "Orientation A: 80%, porównanie z Ania: 3%",
      );
    });

    it("writes no value after the fill, and keeps it in the description", () => {
      renderWithI18n(
        <UniversalAxis start={entryA(5)} comparison={friendEntry(60)} />,
      );

      expect(screen.queryByTestId("universal-axis-value-start")).toBeNull();
      expect(screen.queryByText("5%")).toBeNull();
      expect(screen.getByRole("img")).toHaveAccessibleName(
        "Orientation A: 5%, porównanie z Ania: 60%",
      );
    });

    it("writes no value that fits its fill only without a comparison, and keeps it in the description", () => {
      renderWithI18n(
        <UniversalAxis start={entryA(16)} comparison={friendEntry(60)} />,
      );

      expect(screen.queryByText("16%")).toBeNull();
      expect(screen.getByRole("img")).toHaveAccessibleName(
        "Orientation A: 16%, porównanie z Ania: 60%",
      );
    });

    it("writes the value from the fit threshold of a bar with a comparison on", () => {
      renderWithI18n(
        <UniversalAxis start={entryA(17)} comparison={friendEntry(60)} />,
      );

      expect(screen.getByTestId("universal-axis-fill-start")).toHaveTextContent(
        "17%",
      );
    });

    it("writes each side's value on a double-sided bar unless the other party is close to its cap", () => {
      const { unmount } = renderWithI18n(
        <UniversalAxis
          start={entryA(69)}
          end={entryB(31)}
          comparison={friendEntry(50)}
        />,
      );

      expect(screen.getByTestId("universal-axis-fill-start")).toHaveTextContent(
        "69%",
      );
      expect(screen.getByTestId("universal-axis-fill-end")).toHaveTextContent(
        "31%",
      );

      unmount();
      renderWithI18n(
        <UniversalAxis
          start={entryA(69)}
          end={entryB(31)}
          comparison={friendEntry(90)}
        />,
      );

      expect(screen.getByTestId("universal-axis-fill-start")).toHaveTextContent(
        "69%",
      );
      expect(screen.queryByText("31%")).toBeNull();
      expect(screen.getByRole("img")).toHaveAccessibleName(
        "Orientation A: 69%, Orientation B: 31%, porównanie z Ania: 90%",
      );
    });

    it("writes no value on a track that is hatched whole", () => {
      renderWithI18n(
        <UniversalAxis
          start={{ orientation: orientationA }}
          end={entryB(31)}
          comparison={friendEntry(50)}
        />,
      );

      expect(screen.queryByText(/%/)).toBeNull();
      expect(screen.getByRole("img")).toHaveAccessibleName(
        "Orientation A: brak wyniku, Orientation B: 31%, porównanie z Ania: 50%",
      );
    });
  });

  describe("given an orientation with an image", () => {
    it("renders the image inside the cap", () => {
      renderWithI18n(<UniversalAxis start={entryA(25)} />);

      expect(
        screen.getByTestId("universal-axis-cap-start").querySelector("img"),
      ).toHaveAttribute("src", "https://example.com/a.png");
    });

    it("leaves the cap empty when the image fails to load, as without an image", () => {
      renderWithI18n(<UniversalAxis start={entryA(25)} />);

      const cap = screen.getByTestId("universal-axis-cap-start");

      fireEvent.error(cap.querySelector("img") as HTMLImageElement);

      expect(cap.querySelector("img")).toBeNull();
      expect(cap).toHaveClass("[&>[aria-hidden=true]]:hidden");
      expect(cap.querySelectorAll(":scope > [aria-hidden=true]")).toHaveLength(
        cap.children.length,
      );
      expect(cap).toHaveClass("bg-(--axis-color)");
    });

    it("leaves the mark of the other party empty when its image fails to load", () => {
      renderWithI18n(
        <UniversalAxis
          start={entryA(25)}
          comparison={{ orientation: orientationB, value: 60 }}
        />,
      );

      const image = screen.getByTestId("universal-axis-comparison-image");

      fireEvent.error(image.querySelector("img") as HTMLImageElement);

      expect(image.querySelector("img")).toBeNull();
      expect(image).toHaveClass("[&>[aria-hidden=true]]:hidden");
      expect(
        image.querySelectorAll(":scope > [aria-hidden=true]"),
      ).toHaveLength(image.children.length);
    });
  });

  describe("given an orientation without an image", () => {
    it("renders the cap with colour only", () => {
      renderWithI18n(
        <UniversalAxis
          start={{
            orientation: { ...orientationA, imageUrl: undefined },
            value: 25,
          }}
        />,
      );

      const cap = screen.getByTestId("universal-axis-cap-start");

      expect(cap.querySelector("img")).toBeNull();
      expect(cap).toHaveClass("bg-(--axis-color)");
      expect(cap.style.getPropertyValue("--axis-color")).toBe("#59b6a6");
    });
  });

  describe("given an orientation colour", () => {
    it("darkens the fill against the cap in every mode", () => {
      renderWithI18n(<UniversalAxis start={entryA(25)} />);

      const fill = screen.getByTestId("universal-axis-fill-start");

      expect(fill).toHaveClass("bg-(--axis-color)", "from-black/20");
      expect(screen.getByTestId("universal-axis-cap-start")).not.toHaveClass(
        "from-black/20",
      );
    });

    it("darkens both fills on a double-sided bar", () => {
      renderWithI18n(<UniversalAxis start={entryA(69)} end={entryB(31)} />);

      expect(screen.getByTestId("universal-axis-fill-start")).toHaveClass(
        "from-black/20",
      );
      expect(screen.getByTestId("universal-axis-fill-end")).toHaveClass(
        "from-black/20",
      );
    });
  });

  describe("given a value that its fill has no room for on a short bar", () => {
    const NARROW_HIDDEN = "@max-[2.5rem]:hidden";

    it("moves the value of a one-sided bar beside the fill", () => {
      renderWithI18n(<UniversalAxis start={entryA(17)} />);

      expect(screen.getByTestId("universal-axis-fill-start")).toHaveClass(
        "@container",
      );
      expect(screen.getByText("17%")).toHaveClass("@max-[2.5rem]:left-full");
      expect(screen.getByText("17%")).not.toHaveClass(NARROW_HIDDEN);
    });

    it("leaves out the value next to the other side or the other party", () => {
      const { unmount } = renderWithI18n(
        <UniversalAxis start={entryA(20)} end={entryB(80)} />,
      );

      expect(screen.getByText("20%")).toHaveClass(NARROW_HIDDEN);

      unmount();
      renderWithI18n(
        <UniversalAxis
          start={entryA(20)}
          comparison={{ orientation: orientationB, value: 80 }}
        />,
      );

      expect(screen.getByText("20%")).toHaveClass(NARROW_HIDDEN);
    });
  });

  describe("given a light orientation colour", () => {
    it.each(["#fff176", "#ecf0f2"])(
      "writes the value inside a %s fill in the darkest text colour",
      (color) => {
        renderWithI18n(
          <UniversalAxis
            start={{ orientation: { ...orientationA, color }, value: 70 }}
          />,
        );

        const value = screen.getByText("70%");

        expect(value).toHaveClass("text-gi-dark-primary");
        expect(value).not.toHaveClass("text-white");
      },
    );

    it.each(["#fff176", "#ecf0f2"])(
      "writes the value after a %s fill in the dark text colour",
      (color) => {
        renderWithI18n(
          <UniversalAxis
            start={{ orientation: { ...orientationA, color }, value: 5 }}
          />,
        );

        const value = screen.getByTestId("universal-axis-value-start");

        expect(value).toHaveClass("text-gi-primary");
        expect(value).not.toHaveClass("text-(--axis-color)");
      },
    );

    it("keeps the fill and the cap in the orientation colour", () => {
      renderWithI18n(
        <UniversalAxis
          start={{
            orientation: { ...orientationA, color: "#fff176" },
            value: 70,
          }}
        />,
      );

      expect(screen.getByTestId("universal-axis-fill-start")).toHaveClass(
        "bg-(--axis-color)",
        "from-black/20",
      );
      expect(screen.getByTestId("universal-axis-cap-start")).toHaveClass(
        "bg-(--axis-color)",
      );
    });

    it("decides for each side of a double-sided bar on its own", () => {
      renderWithI18n(
        <UniversalAxis
          start={{
            orientation: { ...orientationA, color: "#fff176" },
            value: 60,
          }}
          end={entryB(40)}
        />,
      );

      expect(screen.getByText("60%")).toHaveClass("text-gi-dark-primary");
      expect(screen.getByText("40%")).toHaveClass("text-white");
    });
  });

  describe("given an orientation colour that is not light", () => {
    it.each(["#59b6a6", "#192430"])(
      "keeps the white value inside a %s fill",
      (color) => {
        renderWithI18n(
          <UniversalAxis
            start={{ orientation: { ...orientationA, color }, value: 70 }}
          />,
        );

        const value = screen.getByText("70%");

        expect(value).toHaveClass("text-white");
        expect(value).not.toHaveClass("text-gi-dark-primary");
      },
    );

    it("keeps the white value inside a fill without a colour", () => {
      renderWithI18n(
        <UniversalAxis
          start={{
            orientation: { ...orientationA, color: undefined },
            value: 70,
          }}
        />,
      );

      expect(screen.getByText("70%")).toHaveClass("text-white");
    });
  });

  describe("given an orientation without a colour", () => {
    it("falls back to the neutral colour", () => {
      renderWithI18n(
        <UniversalAxis
          start={{
            orientation: {
              ...orientationA,
              imageUrl: undefined,
              color: undefined,
            },
            value: 5,
          }}
        />,
      );

      expect(screen.getByTestId("universal-axis-cap-start")).toHaveClass(
        "bg-gi-dark-gray",
      );
      expect(screen.getByTestId("universal-axis-fill-start")).toHaveClass(
        "bg-gi-dark-gray",
        "from-black/20",
      );
      expect(screen.getByTestId("universal-axis-value-start")).toHaveClass(
        "text-gi-dark-gray",
      );
    });
  });

  describe("accessibility", () => {
    it("is exposed as a single image", () => {
      renderWithI18n(
        <UniversalAxis
          start={entryA(69)}
          end={entryB(31)}
          comparison={friendEntry(90)}
        />,
      );

      expect(screen.getAllByRole("img")).toHaveLength(1);
    });

    it("describes orientation names, values and the comparison value", () => {
      renderWithI18n(
        <UniversalAxis
          start={entryA(68.6)}
          end={entryB(31.4)}
          comparison={friendEntry(90)}
        />,
      );

      expect(screen.getByRole("img")).toHaveAccessibleName(
        "Orientation A: 69%, Orientation B: 31%, porównanie z Ania: 90%",
      );
    });

    it("keeps a truncated name complete in the description", () => {
      const longName = "Bardzo długa nazwa orientacji ".repeat(5).trim();

      renderWithI18n(
        <UniversalAxis
          start={{
            orientation: { ...orientationA, name: longName },
            value: 40,
          }}
          showLabels
        />,
      );

      expect(screen.getByRole("img")).toHaveAccessibleName(`${longName}: 40%`);
    });

    it("describes an empty bar", () => {
      renderWithI18n(<UniversalAxis />);

      expect(screen.getByRole("img")).toHaveAccessibleName("Brak wyniku");
    });

    it("exposes no focusable elements", () => {
      const { container } = renderWithI18n(
        <UniversalAxis
          start={entryA(69)}
          end={entryB(31)}
          comparison={friendEntry(90)}
          showLabels
        />,
      );

      expect(
        container.querySelectorAll(
          "a, button, input, select, textarea, [tabindex]",
        ),
      ).toHaveLength(0);
    });
  });

  describe("given invalid input", () => {
    it("renders without throwing", () => {
      expect(() =>
        renderWithI18n(
          <UniversalAxis
            start={entryA(Number.NaN)}
            end={entryB(400)}
            comparison={friendEntry(-50)}
            marker={Number.NaN}
          />,
        ),
      ).not.toThrow();
    });
  });

  describe("on mount", () => {
    it("renders the final state without an entry animation", () => {
      const { container } = renderWithI18n(<UniversalAxis start={entryA(5)} />);

      expect(container.querySelector("[class*='animate']")).toBeNull();
    });
  });

  describe("given an entry without a value", () => {
    it("renders its cap", () => {
      renderWithI18n(<UniversalAxis start={{ orientation: orientationA }} />);

      expect(
        screen.getByTestId("universal-axis-cap-start"),
      ).toBeInTheDocument();
      expect(
        screen.queryByTestId("universal-axis-socket"),
      ).not.toBeInTheDocument();
    });

    it("renders its label when labels are on", () => {
      renderWithI18n(
        <UniversalAxis start={{ orientation: orientationA }} showLabels />,
      );

      expect(screen.getByTestId("universal-axis-labels")).toHaveTextContent(
        "Orientation A",
      );
    });

    it("renders no fill and no number for it", () => {
      renderWithI18n(<UniversalAxis start={{ orientation: orientationA }} />);

      expect(
        screen.queryByTestId("universal-axis-fill-start"),
      ).not.toBeInTheDocument();
      expect(
        screen.queryByTestId("universal-axis-value-start"),
      ).not.toBeInTheDocument();
      expect(screen.getByTestId("universal-axis-track")).toHaveTextContent("");
    });

    it("says in the description that its value is missing", () => {
      renderWithI18n(<UniversalAxis start={{ orientation: orientationA }} />);

      expect(
        screen.getByRole("img", { name: "Orientation A: brak wyniku" }),
      ).toBeInTheDocument();
    });
  });

  describe("given a double-sided bar with one entry without a value", () => {
    it("renders both caps", () => {
      renderWithI18n(
        <UniversalAxis
          start={entryA(69)}
          end={{ orientation: orientationB }}
        />,
      );

      expect(
        screen.getByTestId("universal-axis-cap-start"),
      ).toBeInTheDocument();
      expect(screen.getByTestId("universal-axis-cap-end")).toBeInTheDocument();
    });

    it("fills and describes only the side that has a value", () => {
      renderWithI18n(
        <UniversalAxis
          start={entryA(69)}
          end={{ orientation: orientationB }}
        />,
      );

      expect(screen.getByTestId("universal-axis-fill-start")).toHaveStyle({
        width: "69%",
      });
      expect(
        screen.queryByTestId("universal-axis-fill-end"),
      ).not.toBeInTheDocument();
      expect(
        screen.getByRole("img", {
          name: "Orientation A: 69%, Orientation B: brak wyniku",
        }),
      ).toBeInTheDocument();
    });
  });

  describe("given a comparison and a taker entry without a value", () => {
    it("hatches the whole track", () => {
      renderWithI18n(
        <UniversalAxis
          start={{ orientation: orientationA }}
          comparison={friendEntry(60)}
        />,
      );

      expect(screen.getByTestId("universal-axis-band")).toHaveStyle({
        left: "0%",
        width: "100%",
      });
      expect(
        screen.getByTestId("universal-axis-comparison-image"),
      ).toBeInTheDocument();
    });
  });
});

describe("<UniversalAxis /> - showValues and description", () => {
  describe("given showValues is false on a one-sided bar", () => {
    it("writes no number inside a fill that would fit one", () => {
      renderWithI18n(<UniversalAxis start={entryA(64)} showValues={false} />);

      expect(screen.getByTestId("universal-axis-fill-start")).toHaveStyle({
        width: "64%",
      });
      expect(
        screen.getByTestId("universal-axis-fill-start"),
      ).toBeEmptyDOMElement();
      expect(screen.queryByText(/\d/)).not.toBeInTheDocument();
    });

    it("writes no number after a small fill", () => {
      renderWithI18n(<UniversalAxis start={entryA(5)} showValues={false} />);

      expect(screen.getByTestId("universal-axis-fill-start")).toHaveStyle({
        width: "5%",
      });
      expect(
        screen.queryByTestId("universal-axis-value-start"),
      ).not.toBeInTheDocument();
      expect(screen.queryByText(/\d/)).not.toBeInTheDocument();
    });
  });

  describe("given showValues is false on a double-sided bar", () => {
    it("writes no number on either side", () => {
      renderWithI18n(
        <UniversalAxis
          start={entryA(69)}
          end={entryB(31)}
          showValues={false}
        />,
      );

      expect(
        screen.getByTestId("universal-axis-fill-start"),
      ).toBeEmptyDOMElement();
      expect(
        screen.getByTestId("universal-axis-fill-end"),
      ).toBeEmptyDOMElement();
      expect(screen.queryByTestId(/universal-axis-value/)).toBeNull();
      expect(screen.queryByText(/%/)).not.toBeInTheDocument();
    });
  });

  describe("given showValues is false", () => {
    it("keeps the fills, the caps, the marker and the labels as they are", () => {
      renderWithI18n(
        <UniversalAxis
          start={entryA(140)}
          end={entryB(60)}
          showValues={false}
          showLabels
        />,
      );

      // Values that exceed the track are scaled as they are with numbers.
      expect(screen.getByTestId("universal-axis-fill-start")).toHaveStyle({
        width: "62.5%",
      });
      expect(screen.getByTestId("universal-axis-fill-end")).toHaveStyle({
        width: "37.5%",
      });
      expect(screen.getByTestId("universal-axis-cap-start")).toHaveClass(
        "left-0",
      );
      expect(screen.getByTestId("universal-axis-cap-end")).toHaveClass(
        "right-0",
      );
      expect(
        screen
          .getByTestId("universal-axis-marker")
          .style.getPropertyValue("--axis-position"),
      ).toBe("50%");
      expect(screen.getByText("Orientation A")).toHaveClass("wrap-break-word");
      expect(screen.getByText("Orientation B")).toHaveClass("text-right");
    });

    it("keeps the band and the image of a comparison, with no number", () => {
      renderWithI18n(
        <UniversalAxis
          start={entryA(25)}
          comparison={friendEntry(77)}
          showValues={false}
        />,
      );

      expect(screen.getByTestId("universal-axis-band")).toHaveStyle({
        left: "25%",
        width: "52%",
      });
      expect(
        screen.getByTestId("universal-axis-comparison-image"),
      ).toBeInTheDocument();
      expect(screen.queryByText(/%/)).not.toBeInTheDocument();
    });

    it("describes the bar by its names, with no number", () => {
      renderWithI18n(
        <UniversalAxis
          start={entryA(69)}
          end={{ orientation: orientationB }}
          showValues={false}
        />,
      );

      expect(screen.getByRole("img")).toHaveAccessibleName(
        "Orientation A, Orientation B",
      );
    });

    it("describes a comparison by its name, with no number", () => {
      renderWithI18n(
        <UniversalAxis
          start={entryA(69)}
          end={entryB(31)}
          comparison={friendEntry(90)}
          showValues={false}
        />,
      );

      expect(screen.getByRole("img")).toHaveAccessibleName(
        "Orientation A, Orientation B, porównanie z Ania",
      );
    });

    it("leaves out an entry and a comparison that have no name", () => {
      renderWithI18n(
        <UniversalAxis
          start={{
            orientation: { ...orientationA, name: undefined },
            value: 69,
          }}
          end={entryB(31)}
          comparison={{ orientation: { ...friend, name: "  " }, value: 90 }}
          showValues={false}
        />,
      );

      expect(screen.getByRole("img")).toHaveAccessibleName("Orientation B");
    });

    it("falls back to the text of an empty bar when there is no name", () => {
      renderWithI18n(
        <UniversalAxis
          start={{
            orientation: { ...orientationA, name: undefined },
            value: 69,
          }}
          showValues={false}
        />,
      );

      expect(screen.getByRole("img")).toHaveAccessibleName("Brak wyniku");
    });
  });

  describe("given a description", () => {
    it("uses it as the description of the image", () => {
      renderWithI18n(
        <UniversalAxis
          start={entryA(69)}
          end={entryB(31)}
          showValues={false}
          description="„Orientation A” i „Orientation B”: wyższy wynik po stronie „Orientation A”"
        />,
      );

      expect(screen.getAllByRole("img")).toHaveLength(1);
      expect(screen.getByRole("img")).toHaveAccessibleName(
        "„Orientation A” i „Orientation B”: wyższy wynik po stronie „Orientation A”",
      );
    });

    it("still draws the numbers when showValues is not false", () => {
      renderWithI18n(
        <UniversalAxis
          start={entryA(69)}
          end={entryB(31)}
          description="Opis słowny"
        />,
      );

      expect(screen.getByRole("img")).toHaveAccessibleName("Opis słowny");
      expect(screen.getByText("69%")).toBeInTheDocument();
      expect(screen.getByText("31%")).toBeInTheDocument();
    });
  });

  describe("given a blank description", () => {
    it("uses the bar's own description", () => {
      const { unmount } = renderWithI18n(
        <UniversalAxis start={entryA(69)} description="" />,
      );

      expect(screen.getByRole("img")).toHaveAccessibleName(
        "Orientation A: 69%",
      );

      unmount();
      renderWithI18n(
        <UniversalAxis
          start={entryA(69)}
          showValues={false}
          description={" \n "}
        />,
      );

      expect(screen.getByRole("img")).toHaveAccessibleName("Orientation A");
    });
  });

  describe("given neither prop", () => {
    it("draws and describes the bar exactly as before", () => {
      const { container } = renderWithI18n(
        <UniversalAxis
          start={entryA(69)}
          end={entryB(31)}
          comparison={friendEntry(90)}
          showLabels
        />,
      );
      const markup = container.innerHTML;

      // `showValues` on is the same as not passing it.
      renderWithI18n(
        <UniversalAxis
          start={entryA(69)}
          end={entryB(31)}
          comparison={friendEntry(90)}
          showLabels
          showValues
          description={undefined}
        />,
      );

      expect(
        screen.getAllByRole("img")[1].parentElement?.parentElement?.innerHTML,
      ).toBe(markup);
      expect(screen.getAllByRole("img")[0]).toHaveAccessibleName(
        "Orientation A: 69%, Orientation B: 31%, porównanie z Ania: 90%",
      );
    });

    it("writes a value inside a fill that fits it and after a small one", () => {
      const { unmount } = renderWithI18n(<UniversalAxis start={entryA(64)} />);

      expect(screen.getByTestId("universal-axis-fill-start")).toHaveTextContent(
        "64%",
      );

      unmount();
      renderWithI18n(<UniversalAxis start={entryA(5)} />);

      expect(
        screen.getByTestId("universal-axis-value-start"),
      ).toHaveTextContent("5%");
    });
  });
});

describe("<UniversalAxis /> - isMasked", () => {
  describe("given isMasked and two entries", () => {
    it("renders both caps and, with labels on, both names", () => {
      renderWithI18n(
        <UniversalAxis
          start={entryA(69)}
          end={entryB(31)}
          isMasked
          showLabels
        />,
      );

      expect(screen.getByTestId("universal-axis-cap-start")).toHaveClass(
        "left-0",
      );
      expect(screen.getByTestId("universal-axis-cap-end")).toHaveClass(
        "right-0",
      );
      expect(
        screen
          .getByTestId("universal-axis-cap-start")
          .style.getPropertyValue("--axis-color"),
      ).toBe("#59b6a6");
      expect(screen.getByTestId("universal-axis-labels")).toHaveTextContent(
        "Orientation A",
      );
      expect(screen.getByTestId("universal-axis-labels")).toHaveTextContent(
        "Orientation B",
      );
    });

    it("renders the mask over the track", () => {
      renderWithI18n(
        <UniversalAxis start={entryA(69)} end={entryB(31)} isMasked />,
      );

      const track = screen.getByTestId("universal-axis-track");

      expect(track).toContainElement(screen.getByTestId("universal-axis-mask"));
      expect(track.children).toHaveLength(1);
    });

    it("covers the whole track with the hatch, which holds nothing and carries no style", () => {
      renderWithI18n(
        <UniversalAxis start={entryA(69)} end={entryB(31)} isMasked />,
      );

      const mask = screen.getByTestId("universal-axis-mask");

      expect(mask).toHaveClass("absolute", "inset-0");
      expect(mask.className).toContain("repeating-linear-gradient");
      expect(mask).toBeEmptyDOMElement();
      expect(mask).not.toHaveAttribute("style");
    });

    it("renders no fill, no number and no marker", () => {
      const { container } = renderWithI18n(
        <UniversalAxis
          start={entryA(69)}
          end={entryB(5)}
          isMasked
          showValues
          marker={30}
        />,
      );

      expect(screen.queryByTestId(/universal-axis-fill/)).toBeNull();
      expect(screen.queryByTestId(/universal-axis-value/)).toBeNull();
      expect(screen.queryByTestId("universal-axis-marker")).toBeNull();
      expect(screen.queryByText(/%/)).toBeNull();
      expect(container.innerHTML).not.toMatch(/69|width:|--axis-position/);
    });

    it("renders the same markup with values and without them", () => {
      const { container, unmount } = renderWithI18n(
        <UniversalAxis
          start={entryA(69)}
          end={entryB(31)}
          comparison={friendEntry(90)}
          marker={30}
          isMasked
          showLabels
        />,
      );
      const markup = container.innerHTML;

      unmount();

      const other = renderWithI18n(
        <UniversalAxis
          start={entryA(8)}
          end={entryB(140)}
          isMasked
          showLabels
        />,
      );

      expect(other.container.innerHTML).toBe(markup);

      other.unmount();

      const without = renderWithI18n(
        <UniversalAxis
          start={{ orientation: orientationA }}
          end={{ orientation: orientationB }}
          isMasked
          showLabels
        />,
      );

      expect(without.container.innerHTML).toBe(markup);
    });
  });

  describe("given isMasked and a comparison", () => {
    it("renders no band and no image of the other party", () => {
      renderWithI18n(
        <UniversalAxis
          start={entryA(40)}
          comparison={friendEntry(70)}
          isMasked
        />,
      );

      expect(screen.queryByTestId("universal-axis-band")).toBeNull();
      expect(screen.queryByTestId("universal-axis-comparison-line")).toBeNull();
      expect(
        screen.queryByTestId("universal-axis-comparison-image"),
      ).toBeNull();
      expect(screen.getByTestId("universal-axis-mask")).toBeInTheDocument();
      expect(screen.getByRole("img")).toHaveAccessibleName("Orientation A");
    });
  });

  describe("given isMasked in the one-sided and the empty mode", () => {
    it("hatches the whole track and draws nothing else on it", () => {
      const { unmount } = renderWithI18n(
        <UniversalAxis end={entryB(64)} isMasked />,
      );

      expect(screen.getByTestId("universal-axis-track").children).toHaveLength(
        1,
      );
      expect(screen.getByTestId("universal-axis-mask")).toBeInTheDocument();
      expect(screen.getByTestId("universal-axis-cap-end")).toBeInTheDocument();
      expect(screen.queryByTestId("universal-axis-cap-start")).toBeNull();

      unmount();
      renderWithI18n(<UniversalAxis isMasked />);

      expect(screen.getByTestId("universal-axis-mask")).toBeInTheDocument();
      expect(screen.getByTestId("universal-axis-socket")).toBeInTheDocument();
      expect(screen.queryByTestId("universal-axis-marker")).toBeNull();
    });
  });

  describe("given isMasked and a description", () => {
    it("is one image named by that description", () => {
      renderWithI18n(
        <UniversalAxis
          start={entryA(69)}
          end={entryB(31)}
          isMasked
          showLabels
          description="„Orientation A” i „Orientation B”: wynik ukryty"
        />,
      );

      expect(screen.getAllByRole("img")).toHaveLength(1);
      expect(screen.getByRole("img")).toHaveAccessibleName(
        "„Orientation A” i „Orientation B”: wynik ukryty",
      );
    });
  });

  describe("given isMasked and no description", () => {
    it("is named by the names alone, with no number and nothing about a missing value", () => {
      const { unmount } = renderWithI18n(
        <UniversalAxis
          start={entryA(69)}
          end={entryB(31)}
          comparison={friendEntry(90)}
          isMasked
        />,
      );

      expect(screen.getByRole("img")).toHaveAccessibleName(
        "Orientation A, Orientation B",
      );

      unmount();
      renderWithI18n(
        <UniversalAxis
          start={{ orientation: orientationA }}
          end={entryB(31)}
          isMasked
          showValues
          description="  "
        />,
      );

      expect(screen.getByRole("img")).toHaveAccessibleName(
        "Orientation A, Orientation B",
      );
    });
  });

  describe("given isMasked is false", () => {
    it("renders the bar as before", () => {
      const { container } = renderWithI18n(
        <UniversalAxis
          start={entryA(69)}
          end={entryB(31)}
          comparison={friendEntry(90)}
          showLabels
        />,
      );
      const markup = container.innerHTML;

      renderWithI18n(
        <UniversalAxis
          start={entryA(69)}
          end={entryB(31)}
          comparison={friendEntry(90)}
          showLabels
          isMasked={false}
        />,
      );

      expect(
        screen.getAllByRole("img")[1].parentElement?.parentElement?.innerHTML,
      ).toBe(markup);
      expect(screen.queryByTestId("universal-axis-mask")).toBeNull();
      expect(screen.getAllByTestId("universal-axis-fill-start")[0]).toHaveStyle(
        { width: "69%" },
      );
      expect(screen.getAllByTestId("universal-axis-marker")).toHaveLength(2);
      expect(screen.getAllByRole("img")[0]).toHaveAccessibleName(
        "Orientation A: 69%, Orientation B: 31%, porównanie z Ania: 90%",
      );
    });
  });
});

// What quizzes in use send: the icon of an ideology is a bare glyph smaller
// than the cap, the portrait of an identity a picture larger than it.
describe("<UniversalAxis />", () => {
  const withImage = (imageUrl: string): AxisEntry => ({
    orientation: { ...orientationA, imageUrl },
    value: 60,
  });

  describe("given an orientation whose image is a glyph", () => {
    it("draws the glyph whole on the cap, at its own size, instead of covering the cap with it", () => {
      renderWithI18n(<UniversalAxis start={withImage(GLYPH_ADDRESS)} />);

      expect(screen.getByTestId("universal-axis-cap-start")).toHaveClass(
        "[&>img]:object-scale-down",
      );
    });

    it("does so on both caps of a double-sided bar", () => {
      renderWithI18n(
        <UniversalAxis
          start={withImage(GLYPH_ADDRESS)}
          end={withImage(GLYPH_ADDRESS)}
        />,
      );

      for (const side of ["start", "end"]) {
        expect(screen.getByTestId(`universal-axis-cap-${side}`)).toHaveClass(
          "[&>img]:object-scale-down",
        );
      }
    });
  });

  describe("given an orientation whose image is a picture", () => {
    it("lets the picture cover the cap", () => {
      renderWithI18n(<UniversalAxis start={withImage(PORTRAIT_ADDRESS)} />);

      expect(screen.getByTestId("universal-axis-cap-start")).not.toHaveClass(
        "[&>img]:object-scale-down",
      );
    });
  });

  describe("given a comparison with an orientation whose image is a glyph", () => {
    it("draws the glyph whole at the other side's position", () => {
      renderWithI18n(
        <UniversalAxis
          start={withImage(PORTRAIT_ADDRESS)}
          comparison={{
            orientation: { ...orientationB, imageUrl: GLYPH_ADDRESS },
            value: 20,
          }}
        />,
      );

      expect(screen.getByTestId("universal-axis-comparison-image")).toHaveClass(
        "[&>img]:object-scale-down",
      );
      expect(screen.getByTestId("universal-axis-cap-start")).not.toHaveClass(
        "[&>img]:object-scale-down",
      );
    });
  });
});

describe("<UniversalAxis /> - motion", () => {
  const MOVE = MOVE_CLASS_NAME.split(" ");
  const FILL = FILL_CLASS_NAME.split(" ");

  describe("given a value that changes", () => {
    it("moves the fill to its new width instead of jumping", () => {
      const { rerender } = renderWithI18n(<UniversalAxis start={entryA(25)} />);

      rerender(
        <I18nProvider i18n={i18n}>
          <UniversalAxis start={entryA(60)} />
        </I18nProvider>,
      );

      const fill = screen.getByTestId("universal-axis-fill-start");

      expect(fill).toHaveStyle({ width: "60%" });
      expect(fill).toHaveClass(...FILL);
    });
  });

  describe("given an axis drawn with its value", () => {
    it("draws the fill at its value at once: no starting style, no animation", () => {
      const animate = vi.fn();
      HTMLElement.prototype.animate = animate;
      vi.stubGlobal(
        "matchMedia",
        vi.fn(() => ({ matches: false })),
      );

      try {
        const { unmount } = renderWithI18n(
          <UniversalAxis start={entryA(69)} end={entryB(31)} />,
        );

        for (const side of ["start", "end"]) {
          expect(
            screen.getByTestId(`universal-axis-fill-${side}`).className,
          ).not.toMatch(/starting:|clip-path/);
        }

        unmount();
        renderWithI18n(<UniversalAxis start={entryA(69)} end={entryB(31)} />);

        expect(animate).not.toHaveBeenCalled();
      } finally {
        Reflect.deleteProperty(HTMLElement.prototype, "animate");
        vi.unstubAllGlobals();
      }
    });
  });

  describe("given a masked axis on screen, when it is uncovered", () => {
    const masked = (isMasked: boolean) => (
      <I18nProvider i18n={i18n}>
        <UniversalAxis
          start={entryA(69)}
          end={entryB(31)}
          isMasked={isMasked}
        />
      </I18nProvider>
    );

    it("uncovers each fill from its own end, once", () => {
      const animate = vi.fn();
      HTMLElement.prototype.animate = animate;
      vi.stubGlobal(
        "matchMedia",
        vi.fn(() => ({ matches: false })),
      );

      try {
        const { rerender } = render(masked(true));

        rerender(masked(false));
        rerender(masked(false));

        expect(animate).toHaveBeenCalledTimes(2);
        expect(animate).toHaveBeenCalledWith(
          [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0)" }],
          { duration: 300, easing: "ease-in-out" },
        );
        expect(animate).toHaveBeenCalledWith(
          [{ clipPath: "inset(0 0 0 100%)" }, { clipPath: "inset(0)" }],
          { duration: 300, easing: "ease-in-out" },
        );
      } finally {
        Reflect.deleteProperty(HTMLElement.prototype, "animate");
        vi.unstubAllGlobals();
      }
    });

    it("does not move under reduced motion", () => {
      const animate = vi.fn();
      HTMLElement.prototype.animate = animate;
      vi.stubGlobal(
        "matchMedia",
        vi.fn(() => ({ matches: true })),
      );

      try {
        const { rerender } = render(masked(true));

        rerender(masked(false));

        expect(animate).not.toHaveBeenCalled();
      } finally {
        Reflect.deleteProperty(HTMLElement.prototype, "animate");
        vi.unstubAllGlobals();
      }
    });
  });

  describe("given a value written after the fill", () => {
    it("moves with the fill", () => {
      renderWithI18n(<UniversalAxis start={entryA(5)} />);

      expect(screen.getByTestId("universal-axis-value-start")).toHaveClass(
        ...MOVE,
      );
    });
  });

  describe("given a comparison", () => {
    it("moves its line, its image and its band to a new value, and fades them in when they appear", () => {
      renderWithI18n(
        <UniversalAxis start={entryA(25)} comparison={friendEntry(77)} />,
      );

      for (const testId of [
        "universal-axis-comparison-line",
        "universal-axis-comparison-image",
        "universal-axis-band",
      ]) {
        expect(screen.getByTestId(testId)).toHaveClass(...MOVE);
      }
    });
  });

  describe("given a marker", () => {
    it("moves it to a new place", () => {
      renderWithI18n(<UniversalAxis start={entryA(25)} marker={40} />);

      expect(screen.getByTestId("universal-axis-marker")).toHaveClass(...MOVE);
    });
  });

  describe("given a group", () => {
    const friends: AxisEntry[] = [30, 32, 80].map((value, index) => ({
      orientation: {
        id: `friend-${index}`,
        type: "person",
        name: `Znajomy ${"ABC"[index]}`,
        color: "#00d492",
      },
      value,
    }));

    it("draws a marker for each, and no tick or hatch of a single comparison", () => {
      renderWithI18n(
        <UniversalAxis
          start={{ orientation: orientationA, value: 40 }}
          comparison={{ orientation: friend, value: 60 }}
          group={friends}
        />,
      );

      expect(screen.getAllByTestId("universal-axis-group-marker")).toHaveLength(
        3,
      );
      expect(
        screen.queryByTestId("universal-axis-comparison-line"),
      ).not.toBeInTheDocument();
      expect(
        screen.queryByTestId("universal-axis-band"),
      ).not.toBeInTheDocument();
    });

    it("draws close markers apart", () => {
      renderWithI18n(
        <UniversalAxis
          start={{ orientation: orientationA, value: 40 }}
          group={friends}
        />,
      );

      const positions = screen
        .getAllByTestId("universal-axis-group-marker")
        .map((marker) =>
          Number.parseFloat(marker.style.getPropertyValue("--axis-position")),
        );

      expect(positions[1] - positions[0]).toBeGreaterThanOrEqual(9);
      expect(positions[2]).toBe(80);
    });

    it("names everyone in its description", () => {
      renderWithI18n(
        <UniversalAxis
          start={{ orientation: orientationA, value: 40 }}
          group={friends}
        />,
      );

      expect(screen.getByRole("img")).toHaveAccessibleName(
        "Orientation A: 40%, porównanie z Znajomy A: 30%, porównanie z Znajomy B: 32%, porównanie z Znajomy C: 80%",
      );
    });

    it("does not write a number a marker would cover", () => {
      renderWithI18n(
        <UniversalAxis
          start={{ orientation: orientationA, value: 40 }}
          group={[{ ...friends[0], value: 38 }, friends[2]]}
        />,
      );

      expect(screen.queryByText("40%")).not.toBeInTheDocument();
    });

    it("writes the number when no marker is near it", () => {
      renderWithI18n(
        <UniversalAxis
          start={{ orientation: orientationA, value: 40 }}
          group={[friends[2]]}
        />,
      );

      expect(screen.getByText("40%")).toBeInTheDocument();
    });
  });
});

describe("<UniversalAxis /> - scale", () => {
  const group: AxisComparisonEntry[] = [
    { ...friendEntry(20, 60), orientation: { ...friend, id: "a", name: "A" } },
    { ...friendEntry(80, 20), orientation: { ...friend, id: "b", name: "B" } },
    { ...friendEntry(0, 0), orientation: { ...friend, id: "c", name: "C" } },
  ];
  const getGroupPositions = () =>
    screen
      .getAllByTestId("universal-axis-group-marker")
      .map((marker) => marker.style.getPropertyValue("--axis-position"));

  describe("given a bar with two sides and no scale", () => {
    it("fills the whole bar, and writes and says the same numbers", () => {
      renderWithI18n(<UniversalAxis start={entryA(30)} end={entryB(10)} />);

      expect(screen.getByTestId("universal-axis-fill-start")).toHaveStyle({
        width: "75%",
      });
      expect(screen.getByTestId("universal-axis-fill-end")).toHaveStyle({
        width: "25%",
      });
      expect(screen.getByText("75%")).toBeInTheDocument();
      expect(screen.getByText("25%")).toBeInTheDocument();
      expect(screen.getByRole("img")).toHaveAccessibleName(
        "Orientation A: 75%, Orientation B: 25%",
      );
    });

    it("puts everybody of a group on the same scale, and leaves out who has no place on it", () => {
      renderWithI18n(
        <UniversalAxis start={entryA(30)} end={entryB(10)} group={group} />,
      );

      expect(getGroupPositions()).toEqual(["25%", "80%"]);
      expect(screen.getByRole("img")).toHaveAccessibleName(
        "Orientation A: 75%, Orientation B: 25%, porównanie z A: 25%, porównanie z B: 80%",
      );
    });
  });

  describe("given a separate scale", () => {
    it("draws and says each side's own percent, and everybody's of a group", () => {
      renderWithI18n(
        <UniversalAxis
          start={entryA(30)}
          end={entryB(10)}
          scale="separate"
          group={group.slice(0, 2)}
        />,
      );

      expect(screen.getByTestId("universal-axis-fill-start")).toHaveStyle({
        width: "30%",
      });
      expect(getGroupPositions()).toEqual(["20%", "80%"]);
      expect(screen.getByRole("img")).toHaveAccessibleName(
        "Orientation A: 30%, Orientation B: 10%, porównanie z A: 20%, porównanie z B: 80%",
      );
    });
  });
});

describe("<UniversalAxis /> - the details of an orientation", () => {
  const described = (value: number): AxisEntry => ({
    orientation: { ...orientationA, description: "Opis orientacji A." },
    value,
  });

  it("makes the mark of an orientation with details a button, outside the image of the bar", () => {
    renderWithI18n(<UniversalAxis start={described(69)} end={entryB(31)} />);

    const button = screen.getByRole("button", {
      name: "Szczegóły: Orientation A",
    });

    expect(screen.getByRole("img")).not.toContainElement(button);
    expect(screen.getByRole("img")).toHaveAccessibleName(
      "Orientation A: 69%, Orientation B: 31%",
    );
  });

  it("opens the details when the mark is pressed", () => {
    renderWithI18n(<UniversalAxis start={described(69)} />);

    fireEvent.click(
      screen.getByRole("button", { name: "Szczegóły: Orientation A" }),
    );

    expect(
      screen.getByRole("dialog", { name: "Orientation A" }),
    ).toHaveAccessibleDescription(/Opis orientacji A\.$/);
  });

  it("has no buttons when its parent turns the details off", () => {
    renderWithI18n(<UniversalAxis start={described(69)} hasDetails={false} />);

    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  describe("given actions for its marks", () => {
    it("makes the marks run them in place of opening the orientation card", () => {
      const onStart = vi.fn();

      renderWithI18n(
        <UniversalAxis
          start={described(69)}
          end={entryB(31)}
          markActions={{
            start: { label: "Co przesuwa Cię w lewo", onClick: onStart },
            end: { label: "Co przesuwa Cię w prawo", onClick: vi.fn() },
          }}
        />,
      );
      fireEvent.click(
        screen.getByRole("button", { name: "Co przesuwa Cię w lewo" }),
      );

      expect(onStart).toHaveBeenCalledTimes(1);
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
      expect(
        screen.queryByRole("button", { name: "Szczegóły: Orientation A" }),
      ).not.toBeInTheDocument();
      expect(
        screen.getByRole("button", { name: "Co przesuwa Cię w prawo" }),
      ).toBeInTheDocument();
    });

    it("has no action button for a side it does not draw", () => {
      renderWithI18n(
        <UniversalAxis
          start={described(69)}
          markActions={{
            start: { label: "Start", onClick: vi.fn() },
            end: { label: "Koniec", onClick: vi.fn() },
          }}
        />,
      );

      expect(screen.getAllByRole("button")).toHaveLength(1);
      expect(screen.getByRole("button", { name: "Start" })).toBeInTheDocument();
    });
  });

  it("has no button for a side it does not draw", () => {
    renderWithI18n(
      <UniversalAxis start={{ orientation: described(0).orientation }} />,
    );

    expect(
      screen.getByRole("button", { name: "Szczegóły: Orientation A" }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("button")).toHaveLength(1);
  });

  describe("given orientations with avatars", () => {
    const avatar = {
      kind: "drawing" as const,
      config: AVATAR_IDENTITIES[0].config,
    };

    it("draws each side's cap and the comparison as the avatar, not the image", () => {
      renderWithI18n(
        <UniversalAxis
          start={{ orientation: { ...orientationA, avatar }, value: 60 }}
          end={{ orientation: { ...orientationB, avatar }, value: 40 }}
          comparison={{
            orientation: { ...orientationB, avatar },
            value: 30,
            endValue: 70,
          }}
        />,
      );

      for (const id of [
        "universal-axis-cap-start",
        "universal-axis-cap-end",
        "universal-axis-comparison-image",
      ]) {
        const place = screen.getByTestId(id);

        expect(
          place.querySelector("[data-testid=avatar-renderer]"),
        ).toHaveClass("size-full");
      }
    });

    it("still draws a friend compared as their tint, not an avatar", () => {
      renderWithI18n(
        <UniversalAxis
          start={{ orientation: { ...orientationA, avatar }, value: 60 }}
          comparison={{ orientation: { ...friend, avatar }, value: 30 }}
        />,
      );

      expect(
        screen
          .getByTestId("universal-axis-comparison-image")
          .querySelector("[data-testid=avatar-renderer]"),
      ).toBeNull();
    });
  });
});
