import { createMemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { legacyQuizLoader } from "./legacyQuizLoader";

const open = async (address: string) => {
  const router = createMemoryRouter(
    [
      { path: "/quizzes/:quizSlug", loader: legacyQuizLoader, element: null },
      {
        path: "/surveys/:quizSlug/:sessionId",
        loader: legacyQuizLoader,
        element: null,
      },
      { path: "*", loader: legacyQuizLoader, element: null },
    ],
    { initialEntries: [address] },
  );

  router.initialize();
  await new Promise((resolve) => setTimeout(resolve, 20));

  return router.state.location;
};

describe("legacyQuizLoader()", () => {
  it.each([
    "/quizzes/1MRfrZ26Fl?utm=x",
    "/surveys/1MRfrZ26Fl/gql",
    "/surveys/604d27cc4e81ee00064fc505/6b1dd25678b07f00079d5e37",
    "/en/quizzes/1MRfrZ26Fl",
  ])("leads %s to the landing page of the quiz", async (address) => {
    const location = await open(address);

    expect(location.pathname).toBe("/quizzes/polskie-lata-90");
    expect(location.search).toBe("");
  });

  it("leads the session of the legacy app to the catalogue", async () => {
    expect((await open("/surveys/6b1dd25678b07f00079d5e37/gql")).pathname).toBe(
      "/quizzes",
    );
  });

  it("leaves an address of no migrated quiz as it is", async () => {
    expect((await open("/quizzes/A9BdEG9FwO")).pathname).toBe(
      "/quizzes/A9BdEG9FwO",
    );
  });
});
