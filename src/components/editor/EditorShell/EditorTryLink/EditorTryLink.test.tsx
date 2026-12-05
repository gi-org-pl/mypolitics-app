import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { EditorTryLink } from "./EditorTryLink";

describe("<EditorTryLink />", () => {
  describe("given the address of trying the draft", () => {
    it("is a link named 'Wypróbuj' whose name hides on a phone", () => {
      renderWithI18n(
        <MemoryRouter>
          <EditorTryLink to="/editor/d1/try?tab=questions" />
        </MemoryRouter>,
      );

      expect(screen.getByRole("link", { name: "Wypróbuj" })).toHaveAttribute(
        "href",
        "/editor/d1/try?tab=questions",
      );
      expect(screen.getByText("Wypróbuj")).toHaveClass("sr-only");
    });
  });
});
