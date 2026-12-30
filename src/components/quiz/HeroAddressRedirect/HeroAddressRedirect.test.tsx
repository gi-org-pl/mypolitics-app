import { screen, waitFor } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { PATHS } from "@/constants/paths";
import { getHeroQuizSlug } from "@/services/api/client/getHeroQuizSlug";
import { quizCatalogueStore } from "@/services/api/quizCatalogueStore";
import { FRIEND_IDS } from "@/utils/comparison/people/people.fixtures";
import { getPreparedQuizEntries } from "@/utils/vitest/getPreparedQuizEntries.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { HeroAddressRedirect } from "./HeroAddressRedirect";

vi.mock("@/services/api/client/getHeroQuizSlug");
vi.mock("@/services/api/quizCatalogueStore", async () => {
  const { createSilentQuizCatalogueStore } = await import(
    "@/utils/vitest/createSilentQuizCatalogueStore"
  );

  return { quizCatalogueStore: createSilentQuizCatalogueStore() };
});

const WAITING = "Quiz w drodze";

const renderAt = (address: string, toPath: (slug: string) => string) => {
  const router = createMemoryRouter(
    [
      { path: "/quizzes", element: null },
      { path: "/quizzes/:quizSlug", element: null },
      { path: "/surveys/:quizSlug", element: null },
      {
        path: "/start",
        element: (
          <HeroAddressRedirect toPath={toPath} fallback={<p>{WAITING}</p>} />
        ),
      },
    ],
    { initialEntries: [address] },
  );

  renderWithI18n(<RouterProvider router={router} />);

  return router;
};

describe("<HeroAddressRedirect />", () => {
  beforeEach(() => {
    vi.mocked(getHeroQuizSlug).mockResolvedValue("wyborczy-2027");
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  describe("given another quiz in the hero", () => {
    it.each([
      ["/surveys/wyborczy-2027", PATHS.survey],
      ["/quizzes/wyborczy-2027", PATHS.quiz],
    ])(
      "replaces the visit with %s, with the query and the hash",
      async (pathname, toPath) => {
        const router = renderAt("/start?utm_source=x#top", toPath);

        await waitFor(() =>
          expect(router.state.location).toMatchObject({
            pathname,
            search: "?utm_source=x",
            hash: "#top",
          }),
        );
        expect(router.state.historyAction).toBe("REPLACE");
      },
    );

    it("keeps a comparison link on the quiz the people in it have results of, asking for nothing", () => {
      const search = `?compare=${FRIEND_IDS[0]}&name=Ola`;
      const router = renderAt(`/start${search}`, PATHS.survey);

      expect(router.state.location).toMatchObject({
        pathname: "/surveys/qt-2025",
        search,
      });
      expect(getHeroQuizSlug).not.toHaveBeenCalled();
    });
  });

  describe("while the hero is asked for", () => {
    it("shows the page on its way and leads nowhere, whatever the build knew", () => {
      vi.mocked(getHeroQuizSlug).mockReturnValue(new Promise(() => {}));

      const router = renderAt("/start", PATHS.survey);

      expect(screen.getByText(WAITING)).toBeInTheDocument();
      expect(router.state.location.pathname).toBe("/start");
    });
  });

  describe("given an API that fails", () => {
    beforeEach(() => {
      vi.mocked(getHeroQuizSlug).mockRejectedValue(new Error("no API"));
    });

    it("leads to the hero of the list known so far", async () => {
      vi.mocked(quizCatalogueStore.restore).mockResolvedValueOnce(
        getPreparedQuizEntries().map((quiz) => ({
          ...quiz,
          specialTags: quiz.slug === "test-filozoficzny" ? ["hero"] : [],
        })),
      );

      const router = renderAt("/start", PATHS.survey);

      await waitFor(() =>
        expect(router.state.location.pathname).toBe("/surveys/test-filozoficzny"),
      );
    });

    it("leads to the list of quizzes when no list is known", async () => {
      const router = renderAt("/start", PATHS.survey);

      await waitFor(() =>
        expect(router.state.location.pathname).toBe("/quizzes"),
      );
    });
  });

  describe("given no quiz in the hero, or one with the standing address as its slug", () => {
    it.each([undefined, "mypolitics"])(
      "replaces the visit with the list of quizzes (%s)",
      async (slug) => {
        vi.mocked(getHeroQuizSlug).mockResolvedValue(slug);

        const router = renderAt("/start", PATHS.quiz);

        await waitFor(() =>
          expect(router.state.location.pathname).toBe("/quizzes"),
        );
        expect(router.state.historyAction).toBe("REPLACE");
      },
    );
  });
});
