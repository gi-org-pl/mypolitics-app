import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ReviewCheck } from "./ReviewCheck";

describe("<ReviewCheck />", () => {
  describe("given what is checked", () => {
    it("is a list item with the text after a tick hidden from screen readers", () => {
      const { container } = render(
        <ul>
          <ReviewCheck text="wyniki da się uczciwie policzyć" />
        </ul>,
      );

      expect(screen.getByRole("listitem")).toHaveTextContent(
        "wyniki da się uczciwie policzyć",
      );
      expect(container.querySelector("span")).toHaveAttribute(
        "aria-hidden",
        "true",
      );
    });
  });
});
