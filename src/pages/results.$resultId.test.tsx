import { act, screen, waitFor } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { getResult } from "@/services/api/client/getResult";
import { getSurvey } from "@/services/api/client/getSurvey";
import { ResultLoadStatus, SurveyLoadStatus } from "@/types/survey";
import { rememberOwnResult } from "@/utils/comparison/own-results/rememberOwnResult";
import { getComparisonStorage } from "@/utils/comparison/people/getComparisonStorage";
import { getSiteMeta } from "@/utils/document/getSiteMeta";
import {
  identityQuizResult,
  identityResultQuiz,
} from "@/utils/result-modules/identityQuizResult.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { createResultLoad } from "@/utils/vitest/survey/createResultLoad";

import ResultsPage, { meta } from "./results.$resultId";

vi.mock("@/services/api/client/getResult");
vi.mock("@/services/api/client/getSurvey");

const { trackView } = vi.hoisted(() => ({ trackView: vi.fn() }));

vi.mock("@/utils/analytics/useTrackView", () => ({
  useTrackView: trackView,
}));

const RESULT_ID = "3f0c2a52-6f7b-4d53-9a55-0d5f1b9f3c11";
const OTHER_RESULT_ID = "0b9f3c1e-5a7d-4e2b-9c41-7f6a2d8e1b35";

const getResultMock = vi.mocked(getResult);
const getSurveyMock = vi.mocked(getSurvey);

const renderPage = (address: string) => {
  const router = createMemoryRouter(
    [{ path: "/results/:resultId", element: <ResultsPage /> }],
    { initialEntries: [address] },
  );

  renderWithI18n(<RouterProvider router={router} />);

  return router;
};

describe("<ResultsPage />", () => {
  beforeEach(() => {
    getResultMock.mockResolvedValue(
      createResultLoad({
        id: RESULT_ID,
        isCalculated: true,
        surveyId: identityResultQuiz.id,
        ...identityQuizResult,
      }),
    );
    getSurveyMock.mockResolvedValue({
      status: SurveyLoadStatus.Ready,
      survey: identityResultQuiz,
    });
  });

  afterEach(() => {
    vi.resetAllMocks();
  });

  describe("given the address of a result", () => {
    it("reads the result the address names", async () => {
      renderPage(`/results/${RESULT_ID}`);

      expect(getResultMock).toHaveBeenCalledWith(RESULT_ID, {
        signal: expect.any(AbortSignal),
      });

      await screen.findByRole("heading", { level: 1 });
    });

    it("shows the screen of that result", async () => {
      renderPage(`/results/${RESULT_ID}`);

      expect(
        await screen.findByRole("heading", {
          level: 1,
          name: "Zielony postępowiec",
        }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("region", { name: "Ideologie" }),
      ).toBeInTheDocument();
    });

    it("titles the document with the name of the quiz once it is known", async () => {
      document.title = "mypolitics";

      renderPage(`/results/${RESULT_ID}`);

      expect(document.title).toBe("mypolitics");

      // The title is set by an effect, which React may run a task after the
      // heading is drawn, so the test waits for the title itself.
      await waitFor(() => expect(document.title).toBe(identityResultQuiz.name));
    });
  });

  describe("given an address that names no result", () => {
    it("says that the result was not found, without asking the API", async () => {
      renderPage("/results/wyniki");

      expect(
        await screen.findByRole("heading", {
          level: 1,
          name: "Nie znaleźliśmy takiego wyniku",
        }),
      ).toBeInTheDocument();
      expect(getResultMock).not.toHaveBeenCalled();
    });
  });

  describe("given analytics", () => {
    it("counts each result opened, without its identifier", async () => {
      const router = renderPage(`/results/${RESULT_ID}`);

      await screen.findByRole("heading", { level: 1 });
      getResultMock.mockResolvedValue({ status: ResultLoadStatus.NotFound });
      await act(() => router.navigate(`/results/${OTHER_RESULT_ID}`));

      const views = trackView.mock.calls.map(([view]) => view);

      expect(new Set(views.map(({ view }) => view))).toEqual(
        new Set([RESULT_ID, OTHER_RESULT_ID]),
      );
      for (const { view, ...sent } of views) {
        expect(sent).toEqual({ name: "results_view" });
      }
    });
  });

  describe("when the address changes to another result", () => {
    it("reads the other result", async () => {
      const router = renderPage(`/results/${RESULT_ID}`);

      await screen.findByRole("heading", { level: 1 });

      getResultMock.mockResolvedValue({ status: ResultLoadStatus.NotFound });
      await act(() => router.navigate(`/results/${OTHER_RESULT_ID}`));

      expect(getResultMock).toHaveBeenLastCalledWith(OTHER_RESULT_ID, {
        signal: expect.any(AbortSignal),
      });
      expect(
        await screen.findByRole("heading", {
          level: 1,
          name: "Nie znaleźliśmy takiego wyniku",
        }),
      ).toBeInTheDocument();
    });
  });

  describe("given the address of a result with a comparison link", () => {
    beforeEach(() => {
      getResultMock.mockImplementation(async (id) =>
        createResultLoad({
          id,
          isCalculated: true,
          surveyId: identityResultQuiz.id,
          ...identityQuizResult,
        }),
      );
    });

    afterEach(() => {
      localStorage.clear();
    });

    it("opens the comparison tab, and keeps the link in the address of someone who is not in it", async () => {
      const router = renderPage(
        `/results/${RESULT_ID}?compare=${RESULT_ID}.${OTHER_RESULT_ID}&name=&name=Ola`,
      );

      expect(
        await screen.findByRole("tab", { name: "Tryb porównania" }),
      ).toHaveAttribute("aria-selected", "true");
      await screen.findByRole("region", { name: "Zgodność" });
      expect(router.state.location.search).toBe(
        `?compare=${RESULT_ID}.${OTHER_RESULT_ID}&name=&name=Ola`,
      );
    });

    it("still opens a link saved under the legacy parameter", async () => {
      renderPage(
        `/results/${RESULT_ID}?porownaj=${RESULT_ID}.${OTHER_RESULT_ID}`,
      );

      expect(
        await screen.findByRole("tab", { name: "Tryb porównania" }),
      ).toHaveAttribute("aria-selected", "true");
    });

    it("lets the link go once it joined the comparison of a result of this browser", async () => {
      rememberOwnResult(getComparisonStorage(), {
        surveyId: identityResultQuiz.id,
        resultId: RESULT_ID,
      });

      const router = renderPage(
        `/results/${RESULT_ID}?compare=${RESULT_ID}.${OTHER_RESULT_ID}&name=&name=Ola&porownaj=${RESULT_ID}`,
      );

      await waitFor(() => expect(router.state.location.search).toBe(""));
      expect(router.state.location.pathname).toBe(`/results/${RESULT_ID}`);
      expect(router.state.historyAction).toBe("REPLACE");
    });

    it("ignores a link that cannot be read", async () => {
      renderPage(`/results/${RESULT_ID}?compare=wyniki`);

      expect(
        await screen.findByRole("tab", { name: "Ten wynik" }),
      ).toHaveAttribute("aria-selected", "true");
    });
  });

  describe("meta", () => {
    const tags = meta({
      params: { resultId: "abc123" },
      matches: [{ meta: getSiteMeta() }, { meta: [] }],
    } as unknown as Parameters<typeof meta>[0]);

    it("lets search engines index the result (owner, 2026-12-05)", () => {
      expect(
        tags.filter((tag) => "name" in tag && tag.name === "robots"),
      ).toEqual([{ name: "robots", content: "index, follow" }]);
    });

    it("names the quiz, not the result, in the title and the preview", () => {
      expect(tags).toEqual(
        expect.arrayContaining([
          { title: "Mój wynik w quizie myPolitics" },
          { property: "og:title", content: "Mój wynik w quizie myPolitics" },
        ]),
      );
      expect(tags.filter((tag) => "title" in tag)).toHaveLength(1);
    });

    it("gives the address of the result as its one canonical address", () => {
      expect(tags.filter((tag) => "rel" in tag)).toEqual([
        {
          tagName: "link",
          rel: "canonical",
          href: "https://mypolitics.pl/results/abc123",
        },
      ]);
      expect(tags).toContainEqual({
        property: "og:url",
        content: "https://mypolitics.pl/results/abc123",
      });
    });
  });
});

describe("structured data of the result page", () => {
  it("has none", () => {
    const tags = meta({
      params: { resultId: "abc123" },
      matches: [{ meta: getSiteMeta() }, { meta: [] }],
    } as unknown as Parameters<typeof meta>[0]);

    expect(tags.some((tag) => "script:ld+json" in tag)).toBe(false);
  });
});
