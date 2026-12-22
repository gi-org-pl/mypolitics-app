import { fireEvent, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";

import { getResult } from "@/services/api/client/getResult";
import { ResultLoadStatus } from "@/types/survey";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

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

describe("<ResultsScreenReady />", () => {
  describe("given a result", () => {
    it("offers its picture while the results are shown, not on the comparison", () => {
      renderReady();

      expect(queryDownload()).toBeInTheDocument();

      fireEvent.click(getTab("Tryb porównania"));

      expect(queryDownload()).not.toBeInTheDocument();

      fireEvent.click(getTab("Twoje wyniki"));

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
});
