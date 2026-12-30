import { act, fireEvent, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { downloadBlob } from "@/utils/file/downloadBlob";
import { renderNodeToPng } from "@/utils/node-image/renderNodeToPng";
import {
  fullShortResults,
  shortResultsBackground,
} from "@/utils/short-results/shortResults.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { SurveyShortResults } from "./SurveyShortResults";
import type { SurveyShortResultsProps } from "./SurveyShortResults.types";

vi.mock("@/utils/node-image/renderNodeToPng");
vi.mock("@/utils/file/downloadBlob");

const DOWNLOAD_FAILED = "Nie udało się pobrać obrazka. Spróbuj ponownie.";
const CARD_FAILED =
  "Nie udało się wczytać skróconych wyników. Pełne wyniki są gotowe.";

const renderPhase = (overrides: Partial<SurveyShortResultsProps> = {}) => {
  const onRetry = vi.fn();
  const onSeeResults = vi.fn();

  renderWithI18n(
    <SurveyShortResults
      results={fullShortResults}
      background={shortResultsBackground}
      quizName="Test poglądów"
      fileName="mypolitics-test.png"
      onRetry={onRetry}
      onSeeResults={onSeeResults}
      {...overrides}
    />,
  );

  return { onRetry, onSeeResults };
};

const getButton = (name: string) => screen.getByRole("button", { name });
const press = (name: string) =>
  act(async () => {
    fireEvent.click(getButton(name));
  });

describe("<SurveyShortResults />", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.resetAllMocks();
  });

  describe("given the results", () => {
    it("shows the card, the way to the full result and the download", async () => {
      const { onSeeResults } = renderPhase();

      expect(screen.getByRole("img", { name: /^Skrócone wyniki/ })).toBe(
        screen.getByTestId("short-results-card"),
      );
      expect(getButton("Pobierz")).toBeEnabled();

      await press("Zobacz pełne wyniki");

      expect(onSeeResults).toHaveBeenCalledTimes(1);
    });
  });

  describe("given a quiz that a programme paid for", () => {
    it("has the signs of the programme on the card that is downloaded", () => {
      renderPhase({ tags: ["funding-fm"] });

      expect(screen.getByTestId("short-results-card")).toContainElement(
        screen.getByTestId("short-results-funding"),
      );
    });
  });

  describe("when the card is downloaded", () => {
    it("saves the picture of the very card that is shown", async () => {
      const blob = new Blob();

      vi.mocked(renderNodeToPng).mockResolvedValue(blob);
      renderPhase();
      await press("Pobierz");
      await vi.waitFor(() =>
        expect(downloadBlob).toHaveBeenCalledWith("mypolitics-test.png", blob),
      );

      expect(renderNodeToPng).toHaveBeenCalledWith(
        screen.getByTestId("short-results-card"),
      );
      expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    });

    it("says that it failed, and leaves both actions on", async () => {
      vi.mocked(renderNodeToPng).mockRejectedValueOnce(new Error("No canvas"));
      renderPhase();
      await press("Pobierz");

      expect(await screen.findByRole("alert")).toHaveTextContent(
        DOWNLOAD_FAILED,
      );
      expect(downloadBlob).not.toHaveBeenCalled();
      expect(getButton("Pobierz")).toBeEnabled();
      expect(getButton("Zobacz pełne wyniki")).toBeEnabled();

      vi.mocked(renderNodeToPng).mockResolvedValue(new Blob());
      await press("Pobierz");
      await vi.waitFor(() => expect(downloadBlob).toHaveBeenCalledTimes(1));

      expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    });
  });

  describe("while the results are read", () => {
    it("says so, with the full result one press away", () => {
      renderPhase({ results: undefined });

      expect(screen.getByRole("status")).toHaveTextContent(
        "Wczytujemy skrócone wyniki",
      );
      expect(getButton("Pobierz")).toBeDisabled();
      expect(getButton("Zobacz pełne wyniki")).toBeEnabled();
    });
  });

  describe("given results that could not be read", () => {
    it("offers to read them again, with the full result one press away", async () => {
      const { onRetry } = renderPhase({ results: undefined, hasFailed: true });

      expect(screen.getByText(CARD_FAILED)).toBeInTheDocument();
      expect(getButton("Zobacz pełne wyniki")).toBeEnabled();
      expect(getButton("Pobierz")).toBeDisabled();

      await press("Spróbuj ponownie");

      expect(onRetry).toHaveBeenCalledTimes(1);
    });
  });

  describe("given results the card cannot draw", () => {
    it("says that the card failed, with the full result one press away", () => {
      vi.spyOn(console, "error").mockImplementation(() => undefined);
      renderPhase({
        results: { ...fullShortResults, axes: [null as never] },
      });

      expect(screen.getByText(CARD_FAILED)).toBeInTheDocument();
      expect(getButton("Zobacz pełne wyniki")).toBeEnabled();
    });
  });
});
