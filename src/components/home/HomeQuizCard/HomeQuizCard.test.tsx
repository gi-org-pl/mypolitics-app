import { fireEvent, screen, within } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { QuizCard } from "@/components/quiz/QuizCard/QuizCard";
import type { HomeQuiz } from "@/types/home";
import { createMessage } from "@/utils/vitest/createMessage";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { HomeQuizCard } from "./HomeQuizCard";
import type { HomeQuizCardProps } from "./HomeQuizCard.types";

// The card renders as it is; the spy shows what it receives where the result
// is a look that only CSS draws (the image, the highlighted card).
vi.mock("@/components/quiz/QuizCard/QuizCard", async (importOriginal) => {
  const original =
    await importOriginal<
      typeof import("@/components/quiz/QuizCard/QuizCard")
    >();

  return { QuizCard: vi.fn(original.QuizCard) };
});

const LOGO_URL = "/assets/quiz-logo-wyborczy-2023.svg";
const BACKGROUND_URL = "/assets/quiz-card-lata-90.png";
const PLAY_NAME = "Rozpocznij quiz";

const LOGO_QUIZ: HomeQuiz = {
  id: "wyborczy-2023",
  name: createMessage("Wyborczy 2023"),
  categories: ["electoral"],
  logoUrl: LOGO_URL,
  description: createMessage(
    "<0>Poznaj najbliższych sobie polityków!</0> Dowiesz się, który jest Tobie najbliższy.",
  ),
  tags: [createMessage("+40K osób"), createMessage("9 min")],
};

const IMAGE_QUIZ: HomeQuiz = {
  id: "polskie-lata-90",
  name: createMessage("Polskie Lata 90."),
  categories: ["social"],
  backgroundUrl: BACKGROUND_URL,
  badge: createMessage("Kiedyś to było... no właśnie, jak?"),
  tags: [],
};

// A quiz the app has a page for: its card links to that page.
const AVAILABLE_QUIZ: HomeQuiz = { ...LOGO_QUIZ, id: "mypolitics" };

const QUIZ_PAGE_TEXT = "Strona quizu";

// The card inside a router, with the page of the quiz behind its link.
const renderCard = (props: HomeQuizCardProps) => {
  const Stub = createRoutesStub([
    { path: "/", Component: () => <HomeQuizCard {...props} /> },
    { path: "/quizzes/:quizSlug", Component: () => <p>{QUIZ_PAGE_TEXT}</p> },
  ]);

  return renderWithI18n(<Stub initialEntries={["/"]} />);
};

const getCardProps = () => vi.mocked(QuizCard).mock.lastCall?.[0];

describe("<HomeQuizCard />", () => {
  beforeEach(() => {
    vi.mocked(QuizCard).mockClear();
  });

  describe("when the quiz has a logo, a description and tags", () => {
    it("names the card by the quiz", () => {
      renderCard({ quiz: LOGO_QUIZ });

      expect(
        screen.getByRole("heading", { name: "Wyborczy 2023" }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("img", { name: "Wyborczy 2023" }),
      ).toHaveAttribute("src", LOGO_URL);
    });

    it("sets the lead of the description in bold and the rest after it", () => {
      renderCard({ quiz: LOGO_QUIZ });

      expect(screen.getByRole("strong")).toHaveTextContent(
        /^Poznaj najbliższych sobie polityków!$/,
      );
      expect(
        screen.getByText(
          (_, element) =>
            element?.textContent ===
            "Poznaj najbliższych sobie polityków! Dowiesz się, który jest Tobie najbliższy.",
        ),
      ).toBeInTheDocument();
    });

    it("renders one chip per tag, in the given order, after the one that says it comes soon", () => {
      renderCard({ quiz: LOGO_QUIZ });

      expect(
        within(screen.getByRole("list"))
          .getAllByRole("listitem")
          .map((chip) => chip.textContent),
      ).toEqual(["Wkrótce", "+40K osób", "9 min"]);
    });

    it("passes no image and no badge to the card", () => {
      renderCard({ quiz: LOGO_QUIZ });

      expect(getCardProps()).toMatchObject({
        backgroundUrl: undefined,
        cta: undefined,
      });
    });
  });

  describe("when the quiz has an image and a badge, and no description", () => {
    it("renders the title and the badge", () => {
      renderCard({ quiz: IMAGE_QUIZ });

      expect(
        screen.getByRole("heading", { name: "Polskie Lata 90." }),
      ).toBeInTheDocument();
      expect(
        screen.getByText("Kiedyś to było... no właśnie, jak?"),
      ).toBeInTheDocument();
    });

    it("passes the image to the card, and no description", () => {
      renderCard({ quiz: IMAGE_QUIZ });

      expect(getCardProps()).toMatchObject({
        backgroundUrl: BACKGROUND_URL,
        description: undefined,
        tags: ["Wkrótce"],
      });
    });
  });

  describe("when the card is not featured", () => {
    it("renders an ordinary card with the play link as an icon", () => {
      renderCard({ quiz: AVAILABLE_QUIZ });

      expect(getCardProps()).toMatchObject({
        isHighlighted: false,
        isShowStartText: false,
      });
      expect(
        screen.getByRole("link", { name: PLAY_NAME }),
      ).not.toHaveTextContent("Rozpocznij");
    });

    it("keeps the image of the quiz at every width", () => {
      renderCard({ quiz: IMAGE_QUIZ });

      expect(getCardProps()).toMatchObject({
        backgroundUrl: BACKGROUND_URL,
        isImageHiddenOnWide: false,
      });
    });
  });

  describe("when the card is featured", () => {
    it("renders a highlighted card whose play link has the start label", () => {
      renderCard({ quiz: AVAILABLE_QUIZ, isFeatured: true });

      expect(getCardProps()).toMatchObject({
        isHighlighted: true,
        isShowStartText: true,
      });
      expect(screen.getByRole("link", { name: PLAY_NAME })).toHaveTextContent(
        "Rozpocznij",
      );
    });

    it("shows the image of the quiz on a narrow screen only", () => {
      renderCard({ quiz: IMAGE_QUIZ, isFeatured: true });

      expect(getCardProps()).toMatchObject({
        backgroundUrl: BACKGROUND_URL,
        isImageHiddenOnWide: true,
      });
    });
  });

  describe("given a quiz the app has a page for", () => {
    it("links the play control to the page of the quiz", () => {
      renderCard({ quiz: AVAILABLE_QUIZ });

      expect(screen.getByRole("link", { name: PLAY_NAME })).toHaveAttribute(
        "href",
        "/quizzes/mypolitics",
      );
      expect(screen.queryByRole("button", { name: PLAY_NAME })).toBeNull();
    });

    it("opens the page of the quiz inside the app when the link is followed", async () => {
      renderCard({ quiz: AVAILABLE_QUIZ });

      fireEvent.click(screen.getByRole("link", { name: PLAY_NAME }));

      expect(await screen.findByText(QUIZ_PAGE_TEXT)).toBeInTheDocument();
    });

    it("has no chip that says it comes soon", () => {
      renderCard({ quiz: AVAILABLE_QUIZ });

      expect(screen.queryByText("Wkrótce")).toBeNull();
    });
  });

  describe("given a quiz the app has no page for yet", () => {
    it("has no start control and no link", () => {
      renderCard({ quiz: LOGO_QUIZ });

      expect(screen.queryByRole("link")).toBeNull();
      expect(screen.queryByRole("button", { name: PLAY_NAME })).toBeNull();
    });

    it("says that it comes soon", () => {
      renderCard({ quiz: LOGO_QUIZ });

      expect(screen.getByText("Wkrótce")).toBeInTheDocument();
    });
  });
});
