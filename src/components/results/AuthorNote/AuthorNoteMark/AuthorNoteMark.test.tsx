import { fireEvent, render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { AuthorNoteMark } from "./AuthorNoteMark";

const getImage = (container: HTMLElement) => container.querySelector("img");

describe("<AuthorNoteMark />", () => {
  describe("given a picture", () => {
    it("shows it, hidden from assistive technology", () => {
      const { container } = render(<AuthorNoteMark imageUrl="/a.png" />);

      expect(getImage(container)).toHaveAttribute("src", "/a.png");
      expect(container.firstChild).toHaveAttribute("aria-hidden", "true");
    });
  });

  describe("given no picture, or one that does not load", () => {
    it("shows a speech bubble", () => {
      const { container, rerender } = render(<AuthorNoteMark />);

      expect(getImage(container)).toBeNull();

      rerender(<AuthorNoteMark imageUrl="/broken.png" />);
      fireEvent.error(getImage(container) as HTMLImageElement);

      expect(getImage(container)).toBeNull();
      expect(container.querySelector(".mask-contain")).toBeInTheDocument();
    });
  });
});
