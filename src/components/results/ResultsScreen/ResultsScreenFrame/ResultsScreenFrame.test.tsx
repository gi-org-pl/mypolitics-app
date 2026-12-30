import { act, fireEvent, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";

import { drawShortResultsCard } from "@/components/results/ShortResultsCard/utils/drawShortResultsCard";
import type { ShortResults } from "@/types/short-results";
import type { Survey } from "@/types/survey";
import { fullShortResults } from "@/utils/short-results/shortResults.fixtures";
import { storeSurveyRecord } from "@/utils/survey/session/hasStartedSurvey.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { ResultsScreenFrame } from "./ResultsScreenFrame";

vi.mock("@/components/results/ShortResultsCard/utils/drawShortResultsCard");
vi.mock("@/utils/file/downloadBlob");

const renderFrame = (survey?: Survey, shortResults?: ShortResults) =>
  renderWithI18n(
    <MemoryRouter>
      <ResultsScreenFrame survey={survey} shortResults={shortResults}>
        <p>The sheet of the result</p>
      </ResultsScreenFrame>
    </MemoryRouter>,
  );

const getStart = () => screen.getByRole("link", { name: "Rozpocznij" });

// The part of the page the sheet stands on.
const getSection = () =>
  screen.getByText("The sheet of the result").parentElement?.parentElement;

describe("<ResultsScreenFrame />", () => {
  describe("given a quiz of myPolitics", () => {
    it("shows its band and takes it again from its slug", () => {
      renderFrame(
        createSurvey({
          name: "Quiz testowy",
          slugs: ["qt-2025"],
        }),
      );

      expect(screen.getByTestId("results-quiz-band")).toHaveTextContent(
        "Quiz testowy",
      );
      expect(getStart()).toHaveAttribute("href", "/surveys/qt-2025");
    });

    it("stands the result on the light background of the quiz", () => {
      renderFrame(createSurvey({ slugs: ["qt-2025"] }));

      const sheet = screen.getByText("The sheet of the result");
      const section = sheet.parentElement?.parentElement;

      expect(section?.querySelector(":scope > [data-style]")).toHaveAttribute(
        "aria-hidden",
        "true",
      );
      expect(sheet.parentElement).toHaveClass("relative", "max-w-178");
    });

    it("takes the height a short result leaves over", () => {
      renderFrame(createSurvey({ slugs: ["qt-2025"] }));

      expect(getSection()).toHaveAttribute("data-fills-main");
      expect(getSection()).toHaveClass("grow", "shrink-0");
    });
  });

  describe("given a quiz of myPolitics with a logo", () => {
    it("shows the logo in place of the name", () => {
      renderFrame(
        createSurvey({ slugs: ["wyborczy-2023"], name: "Test Wyborczy 2023" }),
      );

      expect(
        screen.getByRole("img", { name: "Test Wyborczy 2023" }),
      ).toBeInTheDocument();
      expect(getStart()).toHaveAttribute("href", "/surveys/wyborczy-2023");
    });
  });

  describe("given a quiz a programme paid for", () => {
    it("shows the marking of the programme under the result", () => {
      renderFrame(createSurvey({ tags: ["world", "funding-fm"] }));

      const marking = screen.getByText(/Fundusz Młodzieżowy na lata/);

      expect(getSection()?.compareDocumentPosition(marking)).toBe(
        Node.DOCUMENT_POSITION_FOLLOWING,
      );
    });

    it("draws the downloaded picture with the same tags", async () => {
      vi.mocked(drawShortResultsCard).mockResolvedValue(new Blob());
      renderFrame(
        createSurvey({ tags: ["world", "funding-fm"] }),
        fullShortResults,
      );
      await act(async () => {
        fireEvent.click(
          screen.getByRole("button", {
            name: "Pobierz skrócone wyniki jako obrazek",
          }),
        );
      });

      await vi.waitFor(() =>
        expect(drawShortResultsCard).toHaveBeenCalledWith(
          expect.objectContaining({ tags: ["world", "funding-fm"] }),
        ),
      );
    });
  });

  describe("given a quiz without a funding tag", () => {
    it("shows no marking", () => {
      renderFrame(createSurvey({ tags: ["world"] }));

      expect(screen.queryByText(/^Sfinansowano/)).not.toBeInTheDocument();
    });
  });

  describe("given a quiz of the community", () => {
    afterEach(() => localStorage.clear());

    it("says to continue it when the taker has begun it again", () => {
      storeSurveyRecord("project-of-the-api", { answers: 2 });
      renderFrame(
        createSurvey({
          projectId: "project-of-the-api",
          isOfficial: false,
          slugs: ["moj-quiz"],
        }),
      );

      expect(screen.getByRole("link", { name: "Kontynuuj" })).toHaveAttribute(
        "href",
        "/surveys/moj-quiz",
      );
    });

    it("takes it again at its main slug", () => {
      renderFrame(
        createSurvey({
          isOfficial: false,
          slugs: ["moj-quiz", "stary-adres"],
        }),
      );

      expect(getStart()).toHaveAttribute("href", "/surveys/moj-quiz");
    });

    it("takes it again at its identifier while it has no slug", () => {
      renderFrame(createSurvey({ id: "quiz-id", isOfficial: false }));

      expect(getStart()).toHaveAttribute("href", "/surveys/quiz-id");
    });

    it("shows the logo its address has, whoever the quiz belongs to", () => {
      renderFrame(
        createSurvey({
          isOfficial: false,
          name: "Wyborczy",
          slugs: ["wyborczy-2023"],
        }),
      );

      expect(screen.getByRole("img", { name: "Wyborczy" })).toBeInTheDocument();
    });

    it("shows the name when its address has no logo", () => {
      renderFrame(
        createSurvey({
          isOfficial: false,
          name: "Wyborczy",
          slugs: ["moj-quiz"],
        }),
      );

      expect(screen.queryByRole("img")).not.toBeInTheDocument();
      expect(screen.getByText("Wyborczy")).toBeInTheDocument();
    });
  });

  describe("given a quiz of myPolitics with no slug", () => {
    it("takes it again at its identifier", () => {
      renderFrame(createSurvey({ id: "quiz-id", name: "Quiz bez adresu" }));

      expect(screen.getByText("Quiz bez adresu")).toBeInTheDocument();
      expect(getStart()).toHaveAttribute("href", "/surveys/quiz-id");
    });
  });

  describe("given a result on its way", () => {
    it("holds the place of the band, empty, over the sheet's place", () => {
      renderFrame();

      expect(
        screen.getByTestId("results-quiz-band-placeholder"),
      ).toHaveAttribute("aria-hidden", "true");
      expect(screen.queryByTestId("results-quiz-band")).not.toBeInTheDocument();
      expect(screen.queryByRole("link")).not.toBeInTheDocument();
      expect(screen.getByText("The sheet of the result")).toBeInTheDocument();
    });

    it("takes the height the page leaves over, as the result will", () => {
      renderFrame();

      expect(getSection()).toHaveAttribute("data-fills-main");
      expect(getSection()).toHaveClass("grow", "shrink-0");
    });
  });
});
