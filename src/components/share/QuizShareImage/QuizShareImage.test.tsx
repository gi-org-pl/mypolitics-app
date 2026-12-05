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
});
