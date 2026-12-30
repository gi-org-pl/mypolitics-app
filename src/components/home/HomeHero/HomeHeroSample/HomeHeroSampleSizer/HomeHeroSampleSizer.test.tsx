import { render, screen } from "@testing-library/react";
import { createRef } from "react";
import { describe, expect, it } from "vitest";

import { HomeHeroSampleSizer } from "./HomeHeroSampleSizer";

const FIRST = "Zielony postępowiec";
const LONG = "Konserwatywna wolnościowczni";
const NAMES = [FIRST, LONG, FIRST];

const renderSizer = () => {
  const ref = createRef<HTMLDivElement>();

  render(<HomeHeroSampleSizer ref={ref} name={FIRST} names={NAMES} />);

  return ref;
};

const getSizer = () => screen.getByTestId("home-hero-sample-sizer");

describe("<HomeHeroSampleSizer />", () => {
  describe("given the first example's name and every name", () => {
    it("is laid out unseen, in the cell the examples take", () => {
      renderSizer();

      expect(getSizer()).toHaveClass("invisible", "col-start-1", "row-start-1");
    });

    it("lays the symbol out over the name where the card is narrow, as an example does", () => {
      renderSizer();

      expect(getSizer()).toHaveClass(
        "@max-[17.5rem]:flex-col",
        "@max-[17.5rem]:items-start",
      );
    });

    it("keeps a place for the symbol at the size an example draws it, with no image", () => {
      renderSizer();

      expect(screen.getByTestId("orientation-avatar")).toHaveClass(
        "size-18",
        "@max-[17.5rem]:size-14",
        "md:size-22",
      );
      expect(getSizer().querySelector("img")).toBeNull();
    });

    it("lays out the first example's name in the flow, with a line for the bar", () => {
      const ref = renderSizer();
      const reference = ref.current?.querySelector("[data-sample-reference]");

      expect(reference).toHaveTextContent(FIRST);
      expect(reference).not.toHaveClass("absolute");
      // A no-break space: a line of plain white space would have no height.
      expect(reference?.nextElementSibling?.textContent).toBe(" ");
    });

    it("lays out every name once over it, out of the flow, at its width", () => {
      const ref = renderSizer();
      const names = [
        ...(ref.current?.querySelectorAll<HTMLElement>("[data-sample-name]") ??
          []),
      ];

      expect(names.map((name) => name.dataset.sampleName)).toEqual([
        FIRST,
        LONG,
      ]);
      for (const name of names) {
        expect(name).toHaveClass("absolute", "inset-x-0", "top-0");
      }
      expect(ref.current).toHaveClass("relative", "grow");
    });
  });
});
