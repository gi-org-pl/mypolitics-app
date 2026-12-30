import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { OrientationComparisonContext } from "@/utils/comparison/useOrientationComparison";
import { createOrientation } from "@/utils/vitest/createOrientation";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { UniversalAxisDetailsMark } from "./UniversalAxisDetailsMark";

const green = createOrientation("green", "Zielony postępowiec", {
  description: "Przyroda i klimat.",
});

describe("<UniversalAxisDetailsMark />", () => {
  describe("given an orientation with details", () => {
    it.each([
      ["start", "left-0"],
      ["end", "right-0"],
    ] as const)(
      "is a button over the mark at the %s, named after it",
      (side, place) => {
        renderWithI18n(
          <UniversalAxisDetailsMark
            side={side}
            orientation={green}
            onOpen={vi.fn()}
          />,
        );

        const button = screen.getByRole("button", {
          name: "Szczegóły: Zielony postępowiec",
        });

        expect(button).toHaveClass(
          "absolute",
          "top-0",
          place,
          "size-8",
          "cursor-pointer",
          "hover:bg-gi-primary/20",
          ...FOCUS_CLASS_NAME.split(" "),
        );
        expect(button).toHaveAttribute("aria-haspopup", "dialog");
        expect(button).toBeEmptyDOMElement();
      },
    );

    it("opens its orientation when pressed", () => {
      const onOpen = vi.fn();

      renderWithI18n(
        <UniversalAxisDetailsMark
          side="start"
          orientation={green}
          onOpen={onOpen}
        />,
      );

      fireEvent.click(screen.getByRole("button"));

      expect(onOpen).toHaveBeenCalledExactlyOnceWith(green);
    });
  });

  describe("given an orientation with no description", () => {
    const bare = createOrientation("bare", "Bez opisu");

    it("is a button on a result screen that can compare with it", () => {
      renderWithI18n(
        <OrientationComparisonContext.Provider
          value={{ canCompare: (id) => id === "bare", compare: vi.fn() }}
        >
          <UniversalAxisDetailsMark
            side="end"
            orientation={bare}
            onOpen={vi.fn()}
          />
        </OrientationComparisonContext.Provider>,
      );

      expect(
        screen.getByRole("button", { name: "Szczegóły: Bez opisu" }),
      ).toBeInTheDocument();
    });

    it("draws nothing where it cannot be compared with", () => {
      const { container } = renderWithI18n(
        <OrientationComparisonContext.Provider
          value={{ canCompare: () => false, compare: vi.fn() }}
        >
          <UniversalAxisDetailsMark
            side="end"
            orientation={bare}
            onOpen={vi.fn()}
          />
        </OrientationComparisonContext.Provider>,
      );

      expect(container).toBeEmptyDOMElement();
    });
  });

  describe("given an orientation without details, or none", () => {
    it.each([
      [
        "without a description, outside a result screen",
        createOrientation("bare", "Bez opisu"),
      ],
      [
        "without a name",
        createOrientation("anon", undefined, { description: "Opis" }),
      ],
      ["none", undefined],
    ])("draws nothing: %s", (_, orientation) => {
      const { container } = renderWithI18n(
        <UniversalAxisDetailsMark
          side="end"
          orientation={orientation}
          onOpen={vi.fn()}
        />,
      );

      expect(container).toBeEmptyDOMElement();
    });
  });
});
