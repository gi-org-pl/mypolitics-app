import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { QuizShareImage } from "./QuizShareImage";

const PROPS = {
  name: "Test poglądów politycznych",
  description: "Najbardziej zaawansowany test poglądów politycznych.",
  logoSrc: "data:image/svg+xml;base64,PHN2Zy8+",
  host: "mypolitics.pl",
};

const SET = "data:image/png;base64,Zm0=";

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

  describe("given a quiz that a programme paid for", () => {
    it("shows the signs of the programme beside the address", () => {
      const { container } = render(
        <QuizShareImage {...PROPS} fundingSets={[SET]} />,
      );
      const [logo, signs] = container.querySelectorAll("img");

      expect(logo).toHaveAttribute("src", PROPS.logoSrc);
      expect(signs).toHaveAttribute("src", SET);
      expect(screen.getAllByText(PROPS.host)).toHaveLength(1);
    });
  });

  describe("given a quiz that no programme paid for", () => {
    it("shows no picture but the logo", () => {
      const { container } = render(
        <QuizShareImage {...PROPS} fundingSets={[]} />,
      );

      expect(container.querySelectorAll("img")).toHaveLength(1);
    });
  });

  describe("given a name or a description too long for the frame", () => {
    // Satori draws the image and reads `lineClamp`; the DOM of the tests
    // does not know the property, so the element tree is read as it is.
    const findStyleOf = (text: string, fundingSets: string[] = []) => {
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

      return visit(QuizShareImage({ ...PROPS, fundingSets }));
    };

    it("cuts the name after two lines and the description after three", () => {
      expect(findStyleOf(PROPS.name)).toMatchObject({ lineClamp: 2 });
      expect(findStyleOf(PROPS.description)).toMatchObject({ lineClamp: 3 });
    });

    it("cuts the description a line sooner over the signs of two programmes", () => {
      expect(findStyleOf(PROPS.description, [SET])).toMatchObject({
        lineClamp: 3,
      });
      expect(
        findStyleOf(PROPS.description, [SET, `${SET}other`]),
      ).toMatchObject({ lineClamp: 2 });
    });
  });
});
