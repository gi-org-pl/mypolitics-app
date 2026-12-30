import { fireEvent, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";

import type { QuizCatalogueFact } from "@/types/quiz-catalogue";
import { storeSurveyRecord } from "@/utils/survey/session/hasStartedSurvey.fixtures";
import { renderInRoutes } from "@/utils/vitest/renderInRoutes";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";
import { stubViewTransitions } from "@/utils/vitest/stubViewTransitions";

import { HomeHeroIntro } from "./HomeHeroIntro";

const FACTS: QuizCatalogueFact[] = [
  {
    key: "questions",
    icon: "/question.svg",
    label: "102",
    accessibleLabel: "102 pytania",
  },
  {
    key: "time",
    icon: "/clock.svg",
    label: "15 min",
    accessibleLabel: "ok. 15 min",
  },
];

const renderIntro = (
  facts: readonly QuizCatalogueFact[] = FACTS,
  isLoading = false,
) =>
  renderWithI18n(
    <MemoryRouter>
      <HomeHeroIntro
        name="Quiz Tożsamościowy"
        slug="qt-2025"
        facts={facts}
        isLoading={isLoading}
      />
    </MemoryRouter>,
  );

describe("<HomeHeroIntro />", () => {
  describe("given the identity quiz was begun and not finished", () => {
    afterEach(() => sessionStorage.clear());

    it("offers to continue it, to the same questionnaire", () => {
      storeSurveyRecord("qt-2025", { answers: 3 });
      renderIntro();

      expect(
        screen.getByRole("link", { name: "Kontynuuj quiz" }),
      ).toHaveAttribute("href", "/surveys/qt-2025");
      expect(
        screen.queryByRole("link", { name: "Rozpocznij quiz" }),
      ).not.toBeInTheDocument();
    });
  });

  describe("given the identity quiz", () => {
    it("makes its logo the page's heading, named by the quiz", () => {
      renderIntro();

      const heading = screen.getByRole("heading", {
        level: 1,
        name: "Quiz Tożsamościowy",
      });

      expect(heading.querySelector("img")).toHaveAttribute(
        "src",
        expect.stringContaining("quiz-logo-tozsamosc-colour-on-dark"),
      );
    });

    it("says what the quiz is in one paragraph, the first sentence bold", () => {
      renderIntro();

      const lead = screen.getByText(
        "Najbardziej zaawansowany test poglądów politycznych.",
      );

      expect(lead.tagName).toBe("STRONG");
      expect(lead.parentElement).toHaveTextContent(
        "Najbardziej zaawansowany test poglądów politycznych. Poznaj swoją tożsamość, najbliższą ideologię, partię i porównaj ze znajomymi!",
      );
    });

    it("lists the facts as chips", () => {
      renderIntro();

      expect(
        screen.getAllByRole("listitem").map((item) => item.textContent),
      ).toEqual(["102102 pytania", "15 minok. 15 min"]);
      // 6 px apart on a phone, so the three chips share one line at 360 px.
      expect(screen.getByRole("list")).toHaveClass("gap-1.5", "md:gap-2");
    });

    it("starts the quiz's questionnaire", () => {
      renderIntro();

      expect(
        screen.getByRole("link", { name: "Rozpocznij quiz" }),
      ).toHaveAttribute("href", "/surveys/qt-2025");
    });

    it("starts it with the white 52 px pill of the start button, outlined in white on focus", () => {
      renderIntro();

      expect(screen.getByRole("link", { name: "Rozpocznij quiz" })).toHaveClass(
        "group/start",
        "h-13",
        "bg-white",
        "text-gi-primary",
        "focus-visible:outline-white",
      );
    });
  });

  describe("given another quiz", () => {
    const renderOther = (logoUrl?: string) =>
      renderWithI18n(
        <MemoryRouter>
          <HomeHeroIntro
            name="Barometr Prezydencki 2025"
            slug="prezydencki2025"
            description="Sprawdź, na kogo głosować."
            logoUrl={logoUrl}
            facts={FACTS}
            isLoading={false}
          />
        </MemoryRouter>,
      );

    it("makes its name the heading, with what it says of itself", () => {
      renderOther();

      const heading = screen.getByRole("heading", {
        level: 1,
        name: "Barometr Prezydencki 2025",
      });

      expect(heading.querySelector("img")).toBeNull();
      expect(
        screen.getByText("Sprawdź, na kogo głosować."),
      ).toBeInTheDocument();
      expect(
        screen.queryByText(/Najbardziej zaawansowany test/),
      ).not.toBeInTheDocument();
      expect(
        screen.getByRole("link", { name: "Rozpocznij quiz" }),
      ).toHaveAttribute("href", "/surveys/prezydencki2025");
    });

    it("makes its logo the heading when it has one", () => {
      renderOther("/logo.svg");

      expect(
        screen.getByRole("img", { name: "Barometr Prezydencki 2025" }),
      ).toHaveAttribute("src", "/logo.svg");
    });
  });

  describe("while the quiz is read", () => {
    it("has its heading and its start, with shapes in the places of the facts", () => {
      const { container } = renderIntro([], true);

      expect(
        screen.getByRole("heading", { level: 1, name: "Quiz Tożsamościowy" }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("link", { name: "Rozpocznij quiz" }),
      ).toHaveAttribute("href", "/surveys/qt-2025");
      expect(screen.queryByRole("list")).not.toBeInTheDocument();
      expect(container.querySelectorAll(".h-10")).toHaveLength(3);
    });
  });

  describe("given no facts", () => {
    it("draws no list", () => {
      renderIntro([]);

      expect(screen.queryByRole("list")).not.toBeInTheDocument();
    });
  });

  describe("when the quiz is started", () => {
    let restore = () => undefined as void;

    afterEach(() => {
      restore();
      vi.unstubAllGlobals();
    });

    it.each([
      [false, 1],
      [true, 0],
    ])(
      "with reduced motion %s, follows it with %i view transitions",
      async (isReduced, count) => {
        stubReducedMotion(isReduced);
        const transitions = stubViewTransitions();

        restore = transitions.restore;
        renderInRoutes(
          <HomeHeroIntro
            name="Quiz Tożsamościowy"
            slug="qt-2025"
            facts={FACTS}
            isLoading={false}
          />,
          ["/surveys/:quizSlug"],
        );
        fireEvent.click(screen.getByRole("link", { name: "Rozpocznij quiz" }));

        expect(
          await screen.findByText("Arrived at /surveys/qt-2025"),
        ).toBeInTheDocument();
        expect(transitions.start).toHaveBeenCalledTimes(count);
      },
    );
  });
});
