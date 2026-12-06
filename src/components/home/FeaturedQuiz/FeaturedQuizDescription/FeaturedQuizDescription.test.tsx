import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { createMessage } from "@/utils/vitest/createMessage";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { FeaturedQuizDescription } from "./FeaturedQuizDescription";

describe("<FeaturedQuizDescription />", () => {
  describe("given a description", () => {
    it("shows it as a paragraph", () => {
      renderWithI18n(
        <FeaturedQuizDescription
          description={createMessage("Najbardziej zaawansowany test.")}
        />,
      );

      expect(screen.getByText("Najbardziej zaawansowany test.").tagName).toBe(
        "P",
      );
    });
  });

  describe("given no description", () => {
    it("renders nothing", () => {
      const { container } = renderWithI18n(<FeaturedQuizDescription />);

      expect(container).toBeEmptyDOMElement();
    });
  });
});
