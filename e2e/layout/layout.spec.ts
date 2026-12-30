import { expect, type Page, type Route, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { openPage } from "./openPage";

startWithDecidedConsent();

const HOME_PATH = "/";
const QUIZZES_PATH = "/quizzes";
const TERMS_PATH = "/terms";
const UNKNOWN_PATH = "/nie-ma-takiej-strony";
const DATA_ADDRESS = "https://data.mypolitics.pl";
const OPEN_MENU_NAME = "Otwórz menu nawigacji";
const NAVIGATION_LINKS = ["Edu", "Dane", "Quizy"];
const FOOTER_LINKS = ["Regulamin", "Prywatność", "O nas"];
const MOTION_BUTTON = /ruch$/;
const NOT_FOUND_HEADING = /To jest błąd 404/;
const TALL_WINDOW = { width: 1280, height: 1600 };
const LOW_WINDOW = { width: 1280, height: 320 };
const NARROW_WINDOW = { width: 360, height: 740 };
// The narrowest window with the logos and the links of the footer in one row.
const TABLET_WINDOW = { width: 768, height: 1024 };
const GI_LOGO_WIDTH = 50;
// Pages with the stop-motion button, which only the app can put in the footer.
const MOVING_PAGES = [
  { path: "/", reducedMotion: "no-preference" },
  { path: "/", reducedMotion: "reduce" },
  { path: "/quizzes", reducedMotion: "no-preference" },
  { path: "/edu", reducedMotion: "no-preference" },
  { path: "/create", reducedMotion: "no-preference" },
] as const;

const expectHeaderNavigation = async (page: Page) => {
  const navigation = page.getByRole("banner").getByRole("navigation");

  for (const name of NAVIGATION_LINKS) {
    await expect(navigation.getByRole("link", { name })).toBeVisible();
  }
};

const expectFooter = async (page: Page) => {
  const footer = page.getByRole("contentinfo");

  for (const name of FOOTER_LINKS) {
    await expect(footer.getByRole("link", { name })).toBeVisible();
  }
};

// Keeps the app away, so the page stays as it was prerendered.
const holdScripts = (route: Route) =>
  route.request().resourceType() === "script"
    ? route.abort()
    : route.fallback();

// Where each link and the consent button stand in the footer, in a wide window
// and on a phone: in the footer, because the page above it may still grow.
const getFooterLinkPlaces = async (page: Page) => {
  const places: string[] = [];

  for (const size of [LOW_WINDOW, NARROW_WINDOW]) {
    await page.setViewportSize(size);
    places.push(
      ...(await page.getByRole("contentinfo").evaluate((footer) => {
        const { top } = footer.getBoundingClientRect();

        return Array.from(
          footer.querySelectorAll("nav > a, nav > button"),
          (item) => ({
            name: item.textContent,
            box: item.getBoundingClientRect(),
          }),
        )
          .filter(({ name }) => !name?.endsWith("ruch"))
          .map(
            ({ name, box }) =>
              `${name} ${Math.round(box.left)},${Math.round(box.top - top)}`,
          );
      })),
    );
  }

  return places;
};

const getBox = async (page: Page, role: "main" | "contentinfo") => {
  const box = await page.getByRole(role).boundingBox();

  if (!box) {
    throw new Error(`The ${role} landmark is not rendered`);
  }

  return box;
};

test.describe("Feature: Application shell", () => {
  test("Scenario: The shell is on the home page", async ({ page }) => {
    await test.step("Given a user opens the home page", async () => {
      await openPage(page, HOME_PATH);
    });

    await test.step("Then they see the header navigation", async () => {
      await expectHeaderNavigation(page);
    });

    await test.step("And the data link leads outside the app, in a new tab", async () => {
      const data = page.getByRole("banner").getByRole("link", { name: "Dane" });

      await expect(data).toHaveAttribute("href", DATA_ADDRESS);
      await expect(data).toHaveAttribute("target", "_blank");
    });

    await test.step("And they see the footer", async () => {
      await expectFooter(page);
    });
  });

  test("Scenario: The footer stays at the bottom of a short page", async ({
    page,
  }) => {
    await test.step("Given a user opens a page whose content is shorter than the window", async () => {
      await page.setViewportSize(TALL_WINDOW);
      await openPage(page, UNKNOWN_PATH);
      await expect(
        page.getByRole("heading", { name: NOT_FOUND_HEADING }),
      ).toBeVisible();
    });

    await test.step("Then the footer ends at the bottom of the window", async () => {
      await expect(async () => {
        const footer = await getBox(page, "contentinfo");

        expect(footer.y + footer.height).toBeCloseTo(TALL_WINDOW.height, 0);
      }).toPass();
    });
  });

  for (const { path, reducedMotion } of MOVING_PAGES) {
    test(`Scenario: The links of the footer stay in place when the app takes over ${path} (motion: ${reducedMotion})`, async ({
      page,
    }) => {
      const footer = page.getByRole("contentinfo");
      let prerendered: string[] = [];

      await test.step("Given the prerendered page, with an app that has not arrived", async () => {
        await page.emulateMedia({ reducedMotion });
        await page.route("**/*", holdScripts);
        await openPage(page, path);
        await expect(
          footer.getByRole("button", { name: MOTION_BUTTON }),
        ).toHaveCount(0);
        prerendered = await getFooterLinkPlaces(page);
        expect(prerendered.length).toBeGreaterThan(0);
      });

      await test.step("When the app arrives and offers to stop or start the movement", async () => {
        await page.unroute("**/*", holdScripts);
        await openPage(page, path);
        await expect(
          footer.getByRole("button", { name: MOTION_BUTTON }),
        ).toBeVisible();
      });

      await test.step("Then every link stands where it stood, in a wide window and on a phone", async () => {
        expect(await getFooterLinkPlaces(page)).toEqual(prerendered);
      });
    });
  }

  test("Scenario: The links of the footer leave the logos their place on a tablet", async ({
    page,
  }) => {
    const footer = page.getByRole("contentinfo");

    await test.step("Given a user opens a page with the longest row of links in the footer", async () => {
      await page.setViewportSize(TABLET_WINDOW);
      await openPage(page, HOME_PATH);
      await expect(
        footer.getByRole("button", { name: "Zatrzymaj ruch" }),
      ).toBeVisible();
    });

    await test.step("Then the foundation's logo has its full width", async () => {
      const logo = await footer
        .getByRole("img", { name: "Generacja Innowacja" })
        .boundingBox();

      expect(logo?.width).toBeCloseTo(GI_LOGO_WIDTH, 0);
    });
  });

  test("Scenario: The footer follows the content of a long page", async ({
    page,
  }) => {
    await test.step("Given a user opens a page whose content is longer than the window", async () => {
      await page.setViewportSize(LOW_WINDOW);
      await openPage(page, UNKNOWN_PATH);
      await expect(
        page.getByRole("heading", { name: NOT_FOUND_HEADING }),
      ).toBeVisible();
    });

    await test.step("Then the footer starts where the content ends, below the window", async () => {
      await expect(async () => {
        const main = await getBox(page, "main");
        const footer = await getBox(page, "contentinfo");

        expect(footer.y).toBeCloseTo(main.y + main.height, 0);
        expect(footer.y + footer.height).toBeGreaterThan(LOW_WINDOW.height);
      }).toPass();
    });

    await test.step("And the page scrolls as a whole down to the footer", async () => {
      await page.getByRole("contentinfo").scrollIntoViewIfNeeded();

      await expect(page.getByRole("contentinfo")).toBeInViewport();
      expect(await page.evaluate(() => window.scrollY)).toBeGreaterThan(0);
    });

    await test.step("When they follow a link of the footer", async () => {
      await page
        .getByRole("contentinfo")
        .getByRole("link", { name: "Regulamin" })
        .click();
      await expect(page).toHaveURL(TERMS_PATH);
    });

    await test.step("Then the new page starts at the top", async () => {
      await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
      await expect(page.getByRole("banner")).toBeInViewport();
    });
  });

  test("Scenario: An unknown address shows the not-found page inside the shell", async ({
    page,
  }) => {
    await test.step("Given a user opens an address that does not exist", async () => {
      await openPage(page, UNKNOWN_PATH);
    });

    await test.step("Then they see the not-found page", async () => {
      await expect(
        page
          .getByRole("main")
          .getByRole("heading", { name: NOT_FOUND_HEADING }),
      ).toBeVisible();
    });

    await test.step("And they still see the header navigation and the footer", async () => {
      await expectHeaderNavigation(page);
      await expectFooter(page);
    });

    await test.step("When they choose the way back to the home page", async () => {
      await page
        .getByRole("main")
        .getByRole("link", { name: "Strona główna" })
        .click();
    });

    await test.step("Then they are on the home page, without the not-found page", async () => {
      await expect(page).toHaveURL(HOME_PATH);
      await expect(
        page.getByRole("heading", { name: NOT_FOUND_HEADING }),
      ).toBeHidden();
    });
  });

  test("Scenario: The menu of a narrow window opens, navigates and closes", async ({
    page,
  }) => {
    const menu = page.getByRole("banner").getByRole("navigation");
    const heading = page.getByRole("main").getByRole("heading", { level: 1 });
    let homeHeading = "";

    await test.step("Given a user opens the home page in a narrow window", async () => {
      await page.setViewportSize(NARROW_WINDOW);
      await openPage(page, HOME_PATH);
      await expect(
        page.getByRole("button", { name: OPEN_MENU_NAME }),
      ).toBeVisible();
      await expect(menu).toBeHidden();
    });

    await test.step("When they open the navigation menu", async () => {
      await page.getByRole("button", { name: OPEN_MENU_NAME }).click();
    });

    await test.step("Then they see the navigation links, in the same order as the bar, and the way to sign in", async () => {
      await expect(menu.getByRole("link")).toHaveText([
        ...NAVIGATION_LINKS,
        "Zaloguj się",
      ]);
    });

    await test.step("When they choose the quizzes link", async () => {
      homeHeading = await heading.innerText();
      await menu.getByRole("link", { name: "Quizy" }).click();
    });

    // The quizzes page itself comes with its own task: until it exists, this
    // scenario checks what the menu does, not what the destination shows.
    await test.step("Then the app is at the quizzes address", async () => {
      await expect(page).toHaveURL(QUIZZES_PATH);
    });

    // The address changes at once, but the app swaps the view in a view
    // transition and only then counts the new page as the current one - and a
    // menu opened before that is closed by the swap. Wait for the swap.
    await test.step("And the new page has replaced the home page", async () => {
      await expect(heading).not.toHaveText(homeHeading);
    });

    await test.step("And the menu is closed again", async () => {
      await expect(menu).toBeHidden();
      await expect(
        page.getByRole("button", { name: OPEN_MENU_NAME }),
      ).toHaveAttribute("aria-expanded", "false");
    });

    await test.step("When they open the navigation menu again", async () => {
      await page.getByRole("button", { name: OPEN_MENU_NAME }).click();
    });

    await test.step("Then the quizzes link is marked as the current page", async () => {
      await expect(menu.getByRole("link", { name: "Quizy" })).toHaveAttribute(
        "aria-current",
        "page",
      );
      await expect(menu.locator('[aria-current="page"]')).toHaveCount(1);
    });
  });
});
