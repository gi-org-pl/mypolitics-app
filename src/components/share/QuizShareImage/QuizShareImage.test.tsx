import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { QuizShareImage } from "./QuizShareImage";

const PROPS = {
  name: "Test poglądów politycznych",
  description: "Najbardziej zaawansowany test poglądów politycznych.",
  logoSrc: "data:image/svg+xml;base64,PHN2Zy8+",
  host: "mypolitics.pl",
};

describe("<QuizShareImage />", () => {
  describe("given a quiz", () => {
    it("shows its name, its description and the address of the site", () => {
      render(<QuizShareImage {...PROPS} />);

      expect(screen.getByText(PROPS.name)).toBeInTheDocument();
      expect(screen.getByText(PROPS.description)).toBeInTheDocument();
      expect(screen.getByText(PROPS.host)).toBeInTheDocument();
    });

    it("draws the logo from the data address it is given", () => {
      const { container } = render(<QuizShareImage {...PROPS} />);

      expect(container.querySelector("img")).toHaveAttribute(
        "src",
        PROPS.logoSrc,
      );
    });

    it("is the size of a link preview image", () => {
      const { container } = render(<QuizShareImage {...PROPS} />);

      expect(container.firstElementChild).toHaveStyle({
        width: "1200px",
        height: "630px",
      });
    });
  });

  describe("given a name or a description too long for the frame", () => {
    // Satori draws the image and reads `lineClamp`; the DOM of the tests
    // does not know the property, so the element tree is read as it is.
    const findStyleOf = (text: string) => {
      const visit = (node: unknown): Record<string, unknown> | undefined => {
        if (typeof node !== "object" || node === null) return undefined;
        const { props } = node as {
          props: { children?: unknown; style?: Record<string, unknown> };
        };
        if (props.children === text) return props.style;
        const children = Array.isArray(props.children)
          ? props.children
          : [props.children];

        for (const child of children) {
          const style = visit(child);
          if (style) return style;
        }

        return undefined;
      };

      return visit(QuizShareImage(PROPS));
    };

    it("cuts the name after two lines and the description after three", () => {
      expect(findStyleOf(PROPS.name)).toMatchObject({ lineClamp: 2 });
      expect(findStyleOf(PROPS.description)).toMatchObject({ lineClamp: 3 });
    });
  });
});
