import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizStickyStart } from "./QuizStickyStart";
import { useStartLinksInView } from "./utils/useStartLinksInView";

vi.mock("./utils/useStartLinksInView");

const renderBar = () =>
  renderWithI18n(
    <MemoryRouter>
      <QuizStickyStart start={{ type: "survey", slug: "mypolitics" }} />
    </MemoryRouter>,
  );

describe("<QuizStickyStart />", () => {
  afterEach(() => {
    vi.resetAllMocks();
  });

  describe("while no other start link is on screen", () => {
    it("shows its own link to the questionnaire, on phones only", () => {
      vi.mocked(useStartLinksInView).mockReturnValue(false);

      const { container } = renderBar();

      expect(
        screen.getByRole("link", { name: "Rozwiąż quiz" }),
      ).toHaveAttribute("href", "/surveys/mypolitics");
      expect(container.firstElementChild).toHaveClass("md:hidden");
      expect(container.firstElementChild).not.toHaveAttribute("inert");
    });

    it("keeps room for itself at the bottom of the page", () => {
      vi.mocked(useStartLinksInView).mockReturnValue(false);

      renderBar();

      expect(document.body).toHaveClass("max-md:pb-[73px]");
    });
  });

  describe("while another start link is on screen", () => {
    it("slides away and cannot be reached", () => {
      vi.mocked(useStartLinksInView).mockReturnValue(true);

      const { container } = renderBar();

      expect(container.firstElementChild).toHaveClass("translate-y-full");
      expect(container.firstElementChild).toHaveAttribute("inert");
    });
  });
});
