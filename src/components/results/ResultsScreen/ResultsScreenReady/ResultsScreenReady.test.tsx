import { fireEvent, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";

import { OWN_RESULTS_STORAGE_KEY } from "@/constants/storage";
import { getResult } from "@/services/api/client/getResult";
import { ResultLoadStatus } from "@/types/survey";
import { findModule } from "@/utils/result-modules/resolvedModules.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { moduleTaker } from "../ResultsScreenContent/ResultsComparison/ResultsComparison.fixtures";
import { identityResults } from "../ResultsScreenContent/ResultsScreenContent.fixtures";
import { ResultsScreenReady } from "./ResultsScreenReady";
import type { ResultsScreenReadyProps } from "./ResultsScreenReady.types";

vi.mock("@/services/api/client/getResult");

const FRIEND_LINK_ID = "0b9f3c1e-5a7d-4e2b-9c41-7f6a2d8e1b35";
const DOWNLOAD = "Pobierz skrócone wyniki jako obrazek";

const renderReady = (props: Partial<ResultsScreenReadyProps> = {}) =>
  renderWithI18n(
    <MemoryRouter>
      <ResultsScreenReady {...identityResults} {...props} />
    </MemoryRouter>,
  );

const getTab = (name: string) => screen.getByRole("tab", { name });
const queryDownload = () => screen.queryByRole("button", { name: DOWNLOAD });

// The result was handed in from this browser.
const handIn = ({ survey, result }: ResultsScreenReadyProps) =>
  window.localStorage.setItem(
    OWN_RESULTS_STORAGE_KEY,
    JSON.stringify([{ surveyId: survey.id, resultId: result.id }]),
  );

const explainTraits = async () => {
  stubReducedMotion(true);
  renderReady(moduleTaker);
  fireEvent.click(screen.getByRole("button", { name: "Informacje: Cechy" }));

  return screen.findByRole("status", {}, { timeout: 10_000 });
};

const queryAnswers = () => screen.queryByRole("region", { name: "Odpowiedzi" });

describe("<ResultsScreenReady />", () => {
  afterEach(() => {
    window.localStorage.clear();
    vi.unstubAllGlobals();
  });

  describe("given a module that explains itself with the answers", () => {
    it("shows them on a result handed in from this browser", async () => {
      handIn(moduleTaker);

      expect(await explainTraits()).toHaveTextContent("Masz tę cechę");
      expect(queryAnswers()).toBeInTheDocument();
    });

    it("shows none of them on any other result", async () => {
      expect(await explainTraits()).toHaveTextContent("Ten wynik ma tę cechę");
      expect(queryAnswers()).not.toBeInTheDocument();
    });
  });

  describe("given the tab of the results", () => {
    // Read right after the first render, so no other label is shown before it.
    it("calls them the viewer's own on a result handed in from this browser", () => {
      handIn(identityResults);
      renderReady();

      expect(getTab("Twoje wyniki")).toBeInTheDocument();
    });

    it("does not on any other result", () => {
      renderReady();

      expect(getTab("Ten wynik")).toBeInTheDocument();
      expect(
        screen.queryByRole("tab", { name: "Twoje wyniki" }),
      ).not.toBeInTheDocument();
    });
  });

  describe("given a result", () => {
    it("offers its picture while the results are shown, not on the comparison", () => {
      renderReady();

      expect(queryDownload()).toBeInTheDocument();

      fireEvent.click(getTab("Tryb porównania"));

      expect(queryDownload()).not.toBeInTheDocument();

      fireEvent.click(getTab("Ten wynik"));

      expect(queryDownload()).toBeInTheDocument();
    });
  });

  describe("given a comparison link", () => {
    it("opens on the comparison tab, with no picture to download", () => {
      vi.mocked(getResult).mockResolvedValue({
        status: ResultLoadStatus.NotFound,
      });
      renderReady({
        linkPeople: [
          { resultId: identityResults.result.id },
          { resultId: FRIEND_LINK_ID },
        ],
      });

      expect(getTab("Tryb porównania")).toHaveAttribute(
        "aria-selected",
        "true",
      );
      expect(queryDownload()).not.toBeInTheDocument();
    });
  });

  describe("given a result the short card has nothing of", () => {
    it("offers no picture", () => {
      renderReady({
        resolved: {
          ...identityResults.resolved,
          header: undefined,
          modules: [],
        },
      });

      expect(screen.getByTestId("results-quiz-band")).toBeInTheDocument();
      expect(queryDownload()).not.toBeInTheDocument();
    });
  });

  describe("given a quiz with one author", () => {
    it("lets the author speak in the explanation of a module", async () => {
      const module = {
        ...findModule("nolan_chart"),
        description: "Słowa autora.",
      };

      renderReady({
        survey: {
          ...identityResults.survey,
          authors: [{ id: "anna", name: "Anna z Gdyni" }],
        },
        resolved: { ...identityResults.resolved, modules: [module] },
      });
      fireEvent.click(screen.getByRole("button", { name: /^Informacje/ }));

      expect(
        await screen.findByRole("figure", {}, { timeout: 10_000 }),
      ).toHaveTextContent(/Anna z Gdyni.*Słowa autora\./);
    });
  });
});
