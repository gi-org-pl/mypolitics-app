import { act, fireEvent, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { createCatalogueQuiz } from "@/utils/vitest/createCatalogueQuiz";
import { createMessage } from "@/utils/vitest/createMessage";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizCardFeatured } from "./QuizCardFeatured";

type Callback = (entries: { isIntersecting: boolean }[]) => void;

const DESCRIPTION =
  "Głosuj świadomie. Poznaj najbliższego sobie kandydata na prezydenta w 2025!";

// The media queries of the test: reduced motion and the phone's width.
const stubMedia = ({ isReduced = false, isPhone = false } = {}) =>
  vi.stubGlobal(
    "matchMedia",
    vi.fn((query: string) => ({
      matches: query.includes("reduced-motion") ? isReduced : isPhone,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })),
  );

const stubIntersection = () => {
  const callbacks: Callback[] = [];

  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(callback: Callback) {
        callbacks.push(callback);
      }

      observe() {}

      disconnect() {}
    },
  );

  return () =>
    act(() => {
      for (const callback of callbacks) callback([{ isIntersecting: true }]);
    });
};

// The compact count keeps its number and unit together with a no-break space.
const QUIZ = createCatalogueQuiz({
  slug: "prezydencki2025",
  name: "Quiz Prezydencki 2025",
  description: createMessage(DESCRIPTION),
  questionCount: 77,
  takers: 543_000,
  minutes: 10,
});

const renderCard = (quiz = QUIZ) =>
  renderWithI18n(
    <MemoryRouter>
      <QuizCardFeatured quiz={quiz} />
    </MemoryRouter>,
  );

const getTrack = () => screen.getByTestId("quiz-card-featured-track");
const getFirstImage = () => getTrack().querySelector("img");
const wait = (ms: number) => act(() => vi.advanceTimersByTime(ms));

describe("<QuizCardFeatured />", () => {
  let showCard: () => void;

  beforeEach(() => {
    vi.useFakeTimers();
    stubMedia();
    showCard = stubIntersection();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  describe("given a quiz", () => {
    it("is one link to the quiz's page, named by the quiz and described by its description and facts", () => {
      renderCard();

      const link = screen.getByRole("link", { name: "Quiz Prezydencki 2025" });

      expect(screen.getAllByRole("link")).toHaveLength(1);
      expect(link).toHaveAttribute("href", "/quizzes/prezydencki2025");
      expect(link).toHaveAccessibleDescription(
        `${DESCRIPTION} 77 pytań 543\u00a0tys. rozwiązań ok. 10 min`,
      );
    });

    it("shows the name as a heading, the description in full and the facts as chips", () => {
      renderCard();

      expect(
        screen.getByRole("heading", {
          level: 3,
          name: "Quiz Prezydencki 2025",
        }),
      ).toBeInTheDocument();
      expect(screen.getByText(DESCRIPTION)).not.toHaveClass("line-clamp-2");
      expect(screen.getAllByRole("listitem")).toHaveLength(3);
    });

    it("puts the picture beside the text from the tablet up and fills its grid cell", () => {
      renderCard();

      expect(screen.getByRole("link").closest(".group")).toHaveClass(
        "flex-col",
        "md:flex-row",
        "size-full",
      );
    });

    it("plays the movement of its start button while it is pointed at, focused or pressed", () => {
      renderCard();

      expect(screen.getByRole("link").closest(".group")).toHaveClass(
        "group/start",
      );
    });

    it("lifts under the pointer", () => {
      renderCard();

      expect(screen.getByRole("link").closest(".group")?.className).toContain(
        "hover:shadow-",
      );
    });

    it("draws the orientations in the picture, hidden from assistive technology", () => {
      renderCard();

      expect(getTrack().closest("[aria-hidden='true']")).not.toBeNull();
      expect(getFirstImage()).toHaveAttribute("src", "/a.svg");
    });
  });

  describe("given a quiz without a description", () => {
    it("is described by its facts alone", () => {
      renderCard({ ...QUIZ, description: undefined });

      expect(screen.getByRole("link")).toHaveAccessibleDescription(
        "77 pytań 543\u00a0tys. rozwiązań ok. 10 min",
      );
    });
  });

  describe("given a wide screen and the card on screen", () => {
    it("moves the row right by three places every 5 s, in 900 ms", () => {
      renderCard();
      showCard();

      wait(4999);
      expect(getTrack()).not.toHaveClass("md:duration-900");

      wait(1);
      expect(getTrack()).toHaveClass("md:duration-900");

      wait(900);
      expect(getTrack()).not.toHaveClass("md:duration-900");
      // Three places back from the first of three orientations is the first.
      expect(getFirstImage()).toHaveAttribute("src", "/a.svg");
    });
  });

  describe("given a phone and the card on screen", () => {
    it("moves the row right by one place every 2.5 s, in 500 ms", () => {
      stubMedia({ isPhone: true });
      renderCard();
      showCard();

      wait(2500);
      expect(getTrack()).toHaveClass("duration-500");

      wait(500);
      expect(getTrack()).not.toHaveClass("duration-500");
      // The last orientation came in from the left.
      expect(getFirstImage()).toHaveAttribute("src", "/c.svg");
    });
  });

  describe("given reduced motion", () => {
    it("keeps the row where it starts", () => {
      stubMedia({ isReduced: true });
      renderCard();
      showCard();

      wait(20_000);

      expect(getTrack()).not.toHaveClass("transition-transform");
      expect(getFirstImage()).toHaveAttribute("src", "/a.svg");
    });
  });

  describe("while a mouse points at the card", () => {
    it("keeps the row still", () => {
      renderCard();
      showCard();

      fireEvent.pointerEnter(screen.getByRole("link"), {
        pointerType: "mouse",
      });
      wait(20_000);

      expect(getTrack()).not.toHaveClass("transition-transform");
    });
  });

  describe("given an example quiz, published nowhere", () => {
    it("has its heading and line with no link and no play mark", () => {
      renderCard({ ...QUIZ, isExample: true });

      expect(
        screen.getByRole("heading", { name: "Quiz Prezydencki 2025" }),
      ).toBeInTheDocument();
      expect(screen.getByText(DESCRIPTION)).toBeInTheDocument();
      expect(screen.queryByRole("link")).not.toBeInTheDocument();
      expect(
        document.querySelector("[data-start-bars]"),
      ).not.toBeInTheDocument();
    });

    it("stays flat under the pointer, as it cannot be pressed", () => {
      renderCard({ ...QUIZ, isExample: true });

      expect(
        screen.getByRole("heading").closest(".group")?.className,
      ).not.toContain("hover:");
    });
  });
});
