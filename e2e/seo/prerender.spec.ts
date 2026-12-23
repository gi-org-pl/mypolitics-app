import { expect, type Page, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { openPage } from "../layout/openPage";

startWithDecidedConsent();

const QUIZ_PATH = "/quizzes/qt-2025";
const QUIZ_TITLE = "Test poglądów politycznych | myPolitics";
// A quiz the app knows only from the list of quizzes.
const LISTED_QUIZ_PATH = "/quizzes/wyborczy-2023";
const HOME_TITLE = "myPolitics - quizy polityczne i test poglądów";
// A quiz of the home page's list: the identity quiz is the hero, which
// starts its questionnaire instead of opening its page.
const FEATURED_QUIZ = "Quiz Prezydencki 2025";
const FEATURED_QUIZ_PATH = "/quizzes/prezydencki2025";
const HERO_START_PATH = "/surveys/qt-2025";

// The messages React writes to the console when the HTML of the server and
// the first render in the browser differ; a production build reports them
// by number (418: the HTML does not match, 423 and 425: rendered again).
const HYDRATION_ERROR =
  /hydrat|did not match|server rendered HTML|Text content does not match|Minified React error #(418|423|425)/i;
// A prerendered page that shows drawn avatars.
const EDU_PATH = "/edu";
// An address of a prerendered page with a search the HTML was not built
// with, and the one quiz it finds.
const SEARCH_PATH = "/?q=lata";
const SEARCH_RESULT = "Polskie Lata 90.";

const collectConsoleErrors = (page: Page) => {
  const errors: string[] = [];

  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("pageerror", (error) => errors.push(error.message));

  return errors;
};

test.describe("Feature: Pages served as HTML to crawlers", () => {
  test("Scenario: A crawler reads the page of a quiz without running scripts", async ({
    request,
  }) => {
    let html = "";

    await test.step("Given the built site", async () => {
      // The preview of the build serves it the way a static host does.
    });

    await test.step("When a crawler asks for the address of a quiz", async () => {
      const response = await request.get(QUIZ_PATH);

      expect(response.status()).toBe(200);
      html = await response.text();
    });

    await test.step("Then the HTML has the quiz's title, description and canonical address", async () => {
      expect(html).toContain(`<title>${QUIZ_TITLE}</title>`);
      expect(html).toContain('name="description"');
      expect(html).toMatch(
        /rel="canonical" href="https?:\/\/[^"]+\/quizzes\/qt-2025"/,
      );
    });

    await test.step("And the page itself, not an empty shell", async () => {
      expect(html).toContain("<main");
      expect(html).toContain("<footer");
    });
  });

  test("Scenario: A crawler reads the home page without running scripts", async ({
    request,
  }) => {
    const response = await request.get("/");
    const html = await response.text();

    expect(response.status()).toBe(200);
    expect(html).toContain(`<title>${HOME_TITLE}</title>`);
    expect(html).toContain(
      "Najbardziej zaawansowany test poglądów politycznych.",
    );
  });

  test("Scenario: A visitor opens a prerendered page and it comes to life without errors", async ({
    page,
  }) => {
    const errors = collectConsoleErrors(page);

    await test.step("Given a visitor opens the home page", async () => {
      await openPage(page, "/");
    });

    await test.step("Then the page has its title and no hydration error was reported", async () => {
      await expect(page).toHaveTitle(HOME_TITLE);
      expect(errors.filter((error) => HYDRATION_ERROR.test(error))).toEqual([]);
    });

    await test.step("When they open a featured quiz on the home page", async () => {
      await page
        .getByRole("main")
        .getByRole("link", { name: FEATURED_QUIZ, exact: true })
        .click();
    });

    await test.step("Then the quiz opens inside the app", async () => {
      await expect(page).toHaveURL(FEATURED_QUIZ_PATH);
    });
  });

  test("Scenario: A visitor opens a prerendered page with drawn avatars", async ({
    page,
  }) => {
    const errors = collectConsoleErrors(page);

    await test.step("Given a visitor opens the educational section", async () => {
      await openPage(page, EDU_PATH);
    });

    await test.step("Then its avatars are drawn and no hydration error was reported", async () => {
      await expect(
        page.getByTestId("avatar-renderer").locator("img").first(),
      ).toBeAttached();
      expect(errors.filter((error) => HYDRATION_ERROR.test(error))).toEqual([]);
    });
  });

  test("Scenario: A visitor opens a prerendered page with a search in the address", async ({
    page,
  }) => {
    const errors = collectConsoleErrors(page);
    const main = page.getByRole("main");

    await test.step("Given a visitor opens the home page with a search in its address", async () => {
      await openPage(page, SEARCH_PATH);
    });

    await test.step("Then the list holds the search and its quiz, and no hydration error was reported", async () => {
      await expect(main.getByRole("searchbox", { name: "Szukaj" })).toHaveValue(
        "lata",
      );
      await expect(
        main.getByRole("tabpanel").locator('a[href^="/quizzes/"]'),
      ).toHaveCount(1);
      await expect(
        main
          .getByRole("tabpanel")
          .getByRole("link", { name: SEARCH_RESULT, exact: true }),
      ).toBeVisible();
      expect(errors.filter((error) => HYDRATION_ERROR.test(error))).toEqual([]);
    });
  });

  test("Scenario: A crawler reads the address of a result without running scripts", async ({
    request,
  }) => {
    let html = "";

    await test.step("When a crawler asks for the address of a result", async () => {
      const response = await request.get("/results/an-unknown-result");

      html = await response.text();
    });

    await test.step("Then the HTML may be indexed and names the quiz, not a result", async () => {
      expect(html).toContain('name="robots" content="index, follow"');
      expect(html).toContain("<title>Mój wynik w quizie myPolitics</title>");
      expect(html).not.toContain('rel="canonical"');
    });
  });

  test("Scenario: A crawler reads the sign-in page without running scripts", async ({
    request,
  }) => {
    const response = await request.get("/sign-in");
    const html = await response.text();

    expect(response.status()).toBe(200);
    expect(html).toMatch(/name="robots" content="noindex/);
    expect(html).toContain("<title>Zaloguj się | myPolitics</title>");
  });

  test("Scenario: A crawler finds the quizzes by the links of the home page", async ({
    request,
  }) => {
    let internalLinks: string[] = [];

    await test.step("When a crawler reads the links of the home page without running scripts", async () => {
      const html = await (await request.get("/")).text();

      internalLinks = [...html.matchAll(/href="(\/[^"#?]*)/g)]
        .map(([, href]) => href)
        .filter((href) => !href.startsWith("/assets/") && !/\.\w+$/.test(href));
    });

    await test.step("Then every quiz card of the page is a link to the address of its quiz, and the tile leads to all quizzes", async () => {
      expect(internalLinks).toContain("/quizzes/wyborczy-2023");
      // The two featured quizzes and the five of the grid; the identity
      // quiz is the hero, and the tile of all quizzes leads to the rest.
      // The HTML holds each card of the grid twice, as a row for a phone
      // and as a tile, until the app knows the window's width.
      expect(
        new Set(internalLinks.filter((href) => href.startsWith("/quizzes/")))
          .size,
      ).toBe(7);
      expect(internalLinks).toContain("/quizzes");
    });

    await test.step("And the hero links to the questionnaire of the identity quiz", async () => {
      expect(internalLinks).toContain(HERO_START_PATH);
    });
  });

  test("Scenario: A crawler reads the structured data of home and of a quiz", async ({
    request,
  }) => {
    const readBlocks = async (path: string) => {
      const html = await (await request.get(path)).text();

      return [
        ...html.matchAll(
          /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,
        ),
      ].map(([, json]) => JSON.parse(json) as { "@type": string });
    };

    await test.step("Then home has the organisation and the site", async () => {
      expect((await readBlocks("/")).map((block) => block["@type"])).toEqual([
        "Organization",
        "WebSite",
      ]);
    });

    await test.step("And the page of a quiz has the organisation and a page about the quiz", async () => {
      const blocks = await readBlocks(QUIZ_PATH);

      expect(blocks.map((block) => block["@type"])).toEqual([
        "Organization",
        "WebPage",
      ]);
      expect(blocks[1]).toMatchObject({ about: { "@type": "Quiz" } });
    });

    await test.step("And a result has none", async () => {
      expect(await readBlocks("/results/an-unknown-result")).toEqual([]);
    });
  });

  test("Scenario: A link preview finds the image of a quiz", async ({
    request,
  }) => {
    let imagePath = "";

    await test.step("When a crawler reads the image of the page of a quiz", async () => {
      const html = await (await request.get(QUIZ_PATH)).text();
      const [, imageUrl = ""] =
        html.match(/property="og:image" content="([^"]+)"/) ?? [];

      imagePath = new URL(imageUrl).pathname;
    });

    await test.step("Then it is the quiz's own image, a PNG served by the site", async () => {
      expect(imagePath).toBe(`${QUIZ_PATH}/share.png`);

      const response = await request.get(imagePath);

      expect(response.status()).toBe(200);
      expect(response.headers()["content-type"]).toContain("image/png");
      expect((await response.body()).byteLength).toBeLessThan(1_000_000);
    });
  });

  test("Scenario: A crawler finds and reads a quiz of the list of quizzes", async ({
    request,
  }) => {
    let html = "";

    await test.step("Given the sitemap and /llms.txt name the quiz", async () => {
      expect(await (await request.get("/sitemap.xml")).text()).toContain(
        `${LISTED_QUIZ_PATH}</loc>`,
      );
      expect(await (await request.get("/llms.txt")).text()).toContain(
        `${LISTED_QUIZ_PATH})`,
      );
    });

    await test.step("When a crawler asks for its address", async () => {
      const response = await request.get(LISTED_QUIZ_PATH);

      expect(response.status()).toBe(200);
      html = await response.text();
    });

    await test.step("Then the HTML has the quiz's title, canonical address and structured data", async () => {
      expect(html).toMatch(/<title>[^<]*2023[^<]* \| myPolitics<\/title>/);
      expect(html).toMatch(
        /rel="canonical" href="https?:\/\/[^"]+\/quizzes\/wyborczy-2023"/,
      );
      expect(html).toContain('"@type":"Quiz"');
    });

    await test.step("And its own share image, a PNG served by the site", async () => {
      expect(html).toMatch(
        /property="og:image" content="[^"]+\/quizzes\/wyborczy-2023\/share\.png"/,
      );

      const response = await request.get(`${LISTED_QUIZ_PATH}/share.png`);

      expect(response.status()).toBe(200);
      expect(response.headers()["content-type"]).toContain("image/png");
    });
  });

  test("Scenario: A language model reads /llms.txt and follows its links", async ({
    request,
  }) => {
    let text = "";

    await test.step("When it asks for /llms.txt", async () => {
      const response = await request.get("/llms.txt");

      expect(response.status()).toBe(200);
      text = await response.text();
    });

    await test.step("Then it reads the name, the summary and the sections of the site", async () => {
      expect(text.startsWith("# myPolitics\n\n> ")).toBe(true);
      for (const section of [
        "Quizy",
        "Jak liczymy wyniki",
        "Dokumenty",
        "Optional",
      ]) {
        expect(text).toContain(`\n## ${section}\n`);
      }
      expect(text).not.toContain("/results");
    });

    await test.step("And every link to this site answers with its page or document", async () => {
      const paths = [...text.matchAll(/\]\((https?:\/\/[^)]+)\)/g)]
        .map(([, url]) => new URL(url))
        .filter(
          (url) =>
            url.pathname.startsWith("/quizzes") || url.pathname.endsWith(".md"),
        )
        .map((url) => url.pathname);

      expect(paths).toEqual(
        expect.arrayContaining([
          QUIZ_PATH,
          "/terms.md",
          "/privacy.md",
          "/gdpr.md",
        ]),
      );
      for (const path of paths) {
        expect((await request.get(path)).status()).toBe(200);
      }
      expect(await (await request.get("/terms.md")).text()).toMatch(
        /^# Regulamin/,
      );
    });
  });

  test("Scenario: robots.txt states the policy for the crawlers of language models", async ({
    request,
  }) => {
    const robots = await (await request.get("/robots.txt")).text();

    for (const crawler of [
      "GPTBot",
      "ClaudeBot",
      "PerplexityBot",
      "Google-Extended",
    ]) {
      expect(robots).toContain(`User-agent: ${crawler}`);
    }
    // Search engines may fetch everything; the crawlers of language models
    // everything but sign-in, results included.
    expect(robots.startsWith("User-agent: *\nAllow: /\n\n")).toBe(true);
    expect(robots).toContain(
      "User-agent: Applebot-Extended\nDisallow: /sign-in\nDisallow: /login\nDisallow: /sign-up\nDisallow: /password-reset\nDisallow: /account/verify\nAllow: /\n",
    );
    expect(robots).not.toContain("/results");
  });
});
