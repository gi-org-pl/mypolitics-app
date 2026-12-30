import { createMemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { legacyAddressLoader } from "./legacyAddressLoader";

const open = async (address: string) => {
  const router = createMemoryRouter(
    [
      {
        path: "/quizzes/:quizSlug",
        loader: legacyAddressLoader,
        element: null,
      },
      {
        path: "/surveys/:quizSlug/:sessionId",
        loader: legacyAddressLoader,
        element: null,
      },
      { path: "*", loader: legacyAddressLoader, element: null },
    ],
    { initialEntries: [address] },
  );

  router.initialize();
  await new Promise((resolve) => setTimeout(resolve, 20));

  return router.state.location;
};

const load = (address: string) => {
  try {
    return legacyAddressLoader({
      request: new Request(`https://mypolitics.pl${address}`),
    });
  } catch (thrown) {
    return thrown as Response;
  }
};

describe("legacyAddressLoader()", () => {
  it.each([
    "/quizzes/1MRfrZ26Fl?utm=x",
    "/surveys/1MRfrZ26Fl/gql",
    "/surveys/604d27cc4e81ee00064fc505/6b1dd25678b07f00079d5e37",
    "/en/quizzes/1MRfrZ26Fl",
    "/pl/quizzes/1MRfrZ26Fl",
  ])("leads %s to the landing page of the quiz", async (address) => {
    const location = await open(address);

    expect(location.pathname).toBe("/quizzes/test-polityczny-lat-90");
    expect(location.search).toBe("");
  });

  it("leads the session of the legacy app to the catalogue", async () => {
    expect((await open("/surveys/6b1dd25678b07f00079d5e37/gql")).pathname).toBe(
      "/quizzes",
    );
  });

  it("leads the home page with a language prefix to the home page", async () => {
    expect((await open("/pl/")).pathname).toBe("/");
  });

  it("sends a page of the foundation as a redirect to its address", () => {
    const response = load("/talks/e7do7wcgOEQ") as Response;

    expect(response.headers.get("Location")).toBe("https://gi.org.pl/filmy");
  });

  it("answers an address of the app with nothing", () => {
    expect(load("/quizzes/mypolitics")).toBeNull();
  });
});
