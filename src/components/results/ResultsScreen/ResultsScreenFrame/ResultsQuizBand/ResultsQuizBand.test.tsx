import { msg } from "@lingui/core/macro";
import { act, fireEvent, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";

import { drawShortResultsCard } from "@/components/results/ShortResultsCard/utils/drawShortResultsCard";
import { downloadBlob } from "@/utils/file/downloadBlob";
import { knowledgeShortResults } from "@/utils/short-results/shortResults.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ResultsQuizBand } from "./ResultsQuizBand";
import type { ResultsQuizBandProps } from "./ResultsQuizBand.types";

vi.mock("@/components/results/ShortResultsCard/utils/drawShortResultsCard");
vi.mock("@/utils/file/downloadBlob");

const DOWNLOAD = "Pobierz skrócone wyniki jako obrazek";
const BACKGROUND = { slug: "mypolitics", colors: ["#27ae60", "#8e44ad"] };

const renderBand = (props: Partial<ResultsQuizBandProps> = {}) =>
  renderWithI18n(
    <MemoryRouter>
      <ResultsQuizBand
        background={BACKGROUND}
        name="Quiz Tożsamościowy"
        start={{ slug: "mypolitics" }}
        {...props}
      />
    </MemoryRouter>,
  );

const getBand = () => screen.getByTestId("results-quiz-band");
const queryDownload = () => screen.queryByRole("button", { name: DOWNLOAD });

const pressDownload = async () => {
  await act(async () => {
    fireEvent.click(screen.getByRole("button", { name: DOWNLOAD }));
  });
};

describe("<ResultsQuizBand />", () => {
  afterEach(() => {
    vi.resetAllMocks();
  });

  describe("given a result with a picture", () => {
    const picture = {
      shortResults: knowledgeShortResults,
      fileName: "mypolitics-quiz.png",
    };

    it("saves the card of that result, drawn on the background of the quiz", async () => {
      const blob = new Blob();

      vi.mocked(drawShortResultsCard).mockResolvedValue(blob);
      renderBand(picture);
      await pressDownload();
      await vi.waitFor(() =>
        expect(downloadBlob).toHaveBeenCalledWith("mypolitics-quiz.png", blob),
      );

      expect(drawShortResultsCard).toHaveBeenCalledWith({
        results: knowledgeShortResults,
        quizName: "Quiz Tożsamościowy",
        background: BACKGROUND,
      });
      expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    });

    it("draws the card with the tags of the quiz", async () => {
      vi.mocked(drawShortResultsCard).mockResolvedValue(new Blob());
      renderBand({ ...picture, tags: ["funding-fm"] });
      await pressDownload();

      await vi.waitFor(() =>
        expect(drawShortResultsCard).toHaveBeenCalledWith(
          expect.objectContaining({ tags: ["funding-fm"] }),
        ),
      );
    });

    it("cannot be pressed again while the picture is made", async () => {
      vi.mocked(drawShortResultsCard).mockReturnValue(
        new Promise(() => undefined),
      );
      renderBand(picture);
      await pressDownload();

      expect(queryDownload()).toBeDisabled();
    });

    it("says that it failed, and can be pressed again", async () => {
      vi.mocked(drawShortResultsCard).mockRejectedValue(new Error("No canvas"));
      renderBand(picture);
      await pressDownload();

      expect(await screen.findByRole("alert")).toHaveTextContent(
        "Nie udało się pobrać obrazka. Spróbuj ponownie.",
      );
      expect(downloadBlob).not.toHaveBeenCalled();
      expect(queryDownload()).toBeEnabled();
    });
  });

  describe("given no picture of the result", () => {
    it("has no download", () => {
      renderBand();

      expect(queryDownload()).not.toBeInTheDocument();
    });
  });

  describe("given a quiz that can be taken again", () => {
    it("names the quiz in a line of text, leaving the heading to the result", () => {
      renderBand();

      expect(within(getBand()).getByText("Quiz Tożsamościowy").tagName).toBe(
        "P",
      );
      expect(screen.queryByRole("heading")).not.toBeInTheDocument();
    });

    it("leads to the questionnaire of the quiz by the short start", () => {
      renderBand();

      const link = screen.getByRole("link", { name: "Rozpocznij" });

      expect(link).toHaveAttribute("href", "/surveys/mypolitics");
      expect(link).toHaveClass("bg-white");
    });

    it("stands on the dark background of the quiz, hidden from assistive technology", () => {
      renderBand();

      const background = getBand().querySelector("[data-style]");

      expect(background).toHaveAttribute("aria-hidden", "true");
      expect(background?.querySelector("svg")).toBeInTheDocument();
    });
  });

  describe("given a quiz with a logo", () => {
    it("shows the logo in white, named by the quiz", () => {
      renderBand({
        name: "Test Wyborczy 2023",
        logo: { url: "/logo.svg", name: msg`Wyborczy 2023` },
      });

      expect(
        screen.getByRole("img", { name: "Test Wyborczy 2023" }),
      ).toHaveAttribute("src", "/logo.svg");
    });
  });

  describe("given a quiz that cannot be started from here", () => {
    it("has no action", () => {
      renderBand({ start: undefined });

      expect(screen.queryByRole("link")).not.toBeInTheDocument();
      expect(screen.getByText("Quiz Tożsamościowy")).toBeInTheDocument();
    });
  });
});
