import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { HomeQuizCard } from "@/components/shared/HomeQuizCard/HomeQuizCard";
import type { HomeQuiz } from "@/types/home";
import { createMessage } from "@/utils/vitest/createMessage";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { FeaturedQuiz } from "./FeaturedQuiz";

// The card renders as it is; the spy shows what the row passes to it.
vi.mock(
  "@/components/shared/HomeQuizCard/HomeQuizCard",
  async (importOriginal) => {
    const original =
      await importOriginal<
        typeof import("@/components/shared/HomeQuizCard/HomeQuizCard")
      >();

    return { HomeQuizCard: vi.fn(original.HomeQuizCard) };
  },
);

const QUIZ: HomeQuiz = {
  id: "mypolitics",
  name: createMessage("myPolitics"),
  categories: [],
  logoUrl: "/assets/mypolitics-primary-colour-on-light.svg",
  backgroundUrl: "/assets/quiz-card-mypolitics.png",
  description: createMessage(
    "<0>Najbardziej zaawansowany test poglądów politycznych.</0> Poznaj swoją tożsamość!",
  ),
  tags: [createMessage("+1.5M osób"), createMessage("15 min")],
};

const renderFeatured = () =>
  renderWithI18n(
    <MemoryRouter>
      <FeaturedQuiz quiz={QUIZ} />
    </MemoryRouter>,
  );

describe("<FeaturedQuiz />", () => {
  beforeEach(() => {
    vi.mocked(HomeQuizCard).mockClear();
  });

  describe("when it gets a quiz", () => {
    it("renders the quiz once, as the featured card", () => {
      renderFeatured();

      expect(
        screen.getAllByRole("heading", { name: "myPolitics" }),
      ).toHaveLength(1);
      expect(vi.mocked(HomeQuizCard).mock.lastCall?.[0]).toMatchObject({
        quiz: QUIZ,
        isFeatured: true,
      });
    });

    it("renders the banner with the preview of the quiz beside the card", () => {
      renderFeatured();

      expect(
        screen.getByRole("img", { name: "Podgląd wyników quizu myPolitics" }),
      ).toBeInTheDocument();
    });
  });

  describe("given a quiz the app has a page for", () => {
    it("links the card to the page of the quiz", () => {
      renderFeatured();

      expect(
        screen.getByRole("link", { name: "Rozpocznij quiz" }),
      ).toHaveAttribute("href", "/quizzes/mypolitics");
    });
  });
});
