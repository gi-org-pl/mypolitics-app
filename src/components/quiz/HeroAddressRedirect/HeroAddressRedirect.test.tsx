import { render } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { PATHS } from "@/constants/paths";
import { FRIEND_IDS } from "@/utils/comparison/people/people.fixtures";
import { getHeroQuiz } from "@/utils/quiz-catalogue/getHeroQuiz";
import { createCatalogueQuiz } from "@/utils/vitest/createCatalogueQuiz";

import { HeroAddressRedirect } from "./HeroAddressRedirect";

vi.mock("@/utils/quiz-catalogue/getHeroQuiz");

const renderAt = (address: string, toPath: (slug: string) => string) => {
  const router = createMemoryRouter(
    [
      { path: "/quizzes/:quizSlug", element: null },
      { path: "/surveys/:quizSlug", element: null },
      { path: "/start", element: <HeroAddressRedirect toPath={toPath} /> },
    ],
    { initialEntries: [address] },
  );

  render(<RouterProvider router={router} />);

  return router;
};

describe("<HeroAddressRedirect />", () => {
  beforeEach(() => {
    vi.mocked(getHeroQuiz).mockReturnValue(
      createCatalogueQuiz({ slug: "wyborczy-2027" }),
    );
  });

  afterEach(() => {
    vi.resetAllMocks();
  });

  describe("given another quiz in the hero", () => {
    it.each([
      ["/surveys/wyborczy-2027", PATHS.survey],
      ["/quizzes/wyborczy-2027", PATHS.quiz],
    ])(
      "replaces the visit with %s, with the query and the hash",
      (pathname, toPath) => {
        const router = renderAt("/start?utm_source=x#top", toPath);

        expect(router.state.location).toMatchObject({
          pathname,
          search: "?utm_source=x",
          hash: "#top",
        });
        expect(router.state.historyAction).toBe("REPLACE");
      },
    );

    it("keeps a comparison link on the quiz the people in it have results of", () => {
      const search = `?compare=${FRIEND_IDS[0]}&name=Ola`;
      const router = renderAt(`/start${search}`, PATHS.survey);

      expect(router.state.location).toMatchObject({
        pathname: "/surveys/qt-2025",
        search,
      });
    });
  });
});
