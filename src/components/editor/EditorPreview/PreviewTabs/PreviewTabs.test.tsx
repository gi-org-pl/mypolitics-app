import { screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { DRAFT_ID } from "@/utils/quiz-draft/quizDraft.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { PreviewTabs } from "./PreviewTabs";

const renderTabs = () =>
  renderWithI18n(
    <MemoryRouter>
      <PreviewTabs draftId={DRAFT_ID} />
    </MemoryRouter>,
  );

describe("<PreviewTabs />", () => {
  describe("given a draft", () => {
    it("is a navigation with a link to each tab of the editor, none of them open", () => {
      renderTabs();

      const links = within(
        screen.getByRole("navigation", { name: "Części quizu" }),
      ).getAllByRole("link");

      expect(links.map((link) => link.textContent)).toEqual([
        "Podstawy",
        "Pytania",
        "Wyniki",
      ]);
      expect(links.map((link) => link.getAttribute("href"))).toEqual([
        `/editor/${DRAFT_ID}?tab=basics`,
        `/editor/${DRAFT_ID}?tab=questions`,
        `/editor/${DRAFT_ID}?tab=results`,
      ]);
      expect(links.some((link) => link.hasAttribute("aria-current"))).toBe(
        false,
      );
    });

    it("is shown on a computer only", () => {
      renderTabs();

      expect(
        screen.getByRole("navigation", { name: "Części quizu" }),
      ).toHaveClass("hidden", "md:flex");
    });
  });
});
