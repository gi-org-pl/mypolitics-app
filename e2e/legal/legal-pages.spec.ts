import { expect, type Page, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { openPage } from "../layout/openPage";

startWithDecidedConsent();

const HOME_PATH = "/";
const PRIVACY_PATH = "/privacy";
const COOKIES_ANCHOR = "cookies-used";
const COOKIES_HEADING = "Używane pliki cookies";
const TABLE_OF_CONTENTS = "Spis treści";
const NARROW_WINDOW = { width: 360, height: 740 };

const getTitle = (page: Page, name: string) =>
  page.getByRole("heading", { level: 1, name });

const getTableOfContents = (page: Page) =>
  page.getByRole("navigation", { name: TABLE_OF_CONTENTS });

test.describe("Feature: Legal documents", () => {
  test("Scenario: A user reads the terms from the footer", async ({ page }) => {
    await test.step("Given a user is on the home page", async () => {
      await openPage(page, HOME_PATH);
    });

    await test.step("When they follow the terms link of the footer", async () => {
      await page
        .getByRole("contentinfo")
        .getByRole("link", { name: "Regulamin" })
        .click();
    });

    await test.step("Then they see the terms with their version and every section", async () => {
      await expect(page).toHaveURL("/terms");
      await expect(page).toHaveTitle("Regulamin serwisu | myPolitics");
      await expect(getTitle(page, "Regulamin serwisu")).toBeVisible();
      await expect(page.getByText("Wersja", { exact: true })).toBeVisible();
      await expect(
        getTableOfContents(page).getByRole("link", {
          name: "VIII. Postanowienia końcowe",
        }),
      ).toBeVisible();
    });

    await test.step("When they follow the link to the privacy policy in the text", async () => {
      await page.evaluate(() => {
        (window as Window & { stayedLoaded?: boolean }).stayedLoaded = true;
      });
      await page
        .getByRole("main")
        .getByRole("link", { name: "Polityką Prywatności" })
        .click();
    });

    await test.step("Then the policy opens inside the app, without loading it again", async () => {
      await expect(getTitle(page, "Polityka prywatności")).toBeVisible();
      expect(
        await page.evaluate(
          () => (window as Window & { stayedLoaded?: boolean }).stayedLoaded,
        ),
      ).toBe(true);
    });
  });

  test("Scenario: A user goes to a section of the privacy policy", async ({
    page,
  }) => {
    await test.step("Given a user is on the home page", async () => {
      await openPage(page, HOME_PATH);
    });

    await test.step("When they open the privacy policy from the footer", async () => {
      await page
        .getByRole("contentinfo")
        .getByRole("link", { name: "Prywatność" })
        .click();
      await expect(getTitle(page, "Polityka prywatności")).toBeVisible();
    });

    await test.step("And they choose the cookies section in the table of contents", async () => {
      await getTableOfContents(page)
        .getByRole("link", { name: COOKIES_HEADING })
        .click();
    });

    await test.step("Then the address names the section and the section is in view", async () => {
      await expect(page).toHaveURL(`${PRIVACY_PATH}#${COOKIES_ANCHOR}`);
      await expect(
        page.getByRole("heading", { level: 2, name: COOKIES_HEADING }),
      ).toBeInViewport();
    });

    await test.step("When they reload the page at that address", async () => {
      await page.reload();
      await expect(page.getByRole("contentinfo")).toBeVisible();
    });

    await test.step("Then the page opens at the same section", async () => {
      await expect(
        page.getByRole("heading", { level: 2, name: COOKIES_HEADING }),
      ).toBeInViewport();
    });
  });

  test("Scenario: A user goes from the privacy policy to the page on data processing", async ({
    page,
  }) => {
    await test.step("Given a user reads the privacy policy", async () => {
      await openPage(page, PRIVACY_PATH);
    });

    await test.step("When they follow the link to how data is processed", async () => {
      await page
        .getByRole("navigation", { name: "Inne dokumenty" })
        .getByRole("link", { name: "Jak przetwarzamy dane?" })
        .click();
    });

    await test.step("Then they see that page", async () => {
      await expect(page).toHaveURL("/gdpr");
      await expect(getTitle(page, "Jak przetwarzamy dane?")).toBeVisible();
    });
  });

  test("Scenario: A visitor reads the terms from the last step of signing up", async ({
    page,
  }) => {
    const accept = page.getByRole("checkbox", { name: /Akceptuję/ });

    await test.step("Given a visitor is at the last step of signing up", async () => {
      await openPage(page, "/sign-in#error=terms_required");
      await expect(
        page.getByRole("heading", { level: 1, name: "Prawie gotowe" }),
      ).toBeVisible();
    });

    await test.step("When they follow the link to the terms", async () => {
      const [terms] = await Promise.all([
        page.waitForEvent("popup"),
        page
          .getByRole("main")
          .getByRole("link", { name: "Regulamin", exact: true })
          .click(),
      ]);

      await test.step("Then the terms open in a new tab", async () => {
        await expect(terms).toHaveURL(/\/terms$/);
        await expect(getTitle(terms, "Regulamin serwisu")).toBeVisible();
      });
    });

    await test.step("And the step still waits for their consent", async () => {
      await expect(
        page.getByRole("heading", { level: 1, name: "Prawie gotowe" }),
      ).toBeVisible();
      await expect(accept).not.toBeChecked();
    });
  });

  test("Scenario: A user reads the summary of the privacy policy and goes on to the full text", async ({
    page,
  }) => {
    const summary = page.getByRole("region", {
      name: "Najważniejsze w skrócie",
    });

    await test.step("Given a user opens the privacy policy on a phone", async () => {
      await page.setViewportSize(NARROW_WINDOW);
      await openPage(page, PRIVACY_PATH);
    });

    await test.step("Then the summary starts on the first screen, with its points and the note that it is not binding", async () => {
      await expect(
        summary.getByRole("heading", { name: "Najważniejsze w skrócie" }),
      ).toBeInViewport();
      await expect(summary.getByRole("heading", { level: 3 })).toHaveCount(5);
      await expect(
        summary.getByText("Wiążąca jest pełna treść dokumentu poniżej.", {
          exact: false,
        }),
      ).toBeVisible();
    });

    await test.step("When they follow the point about their rights", async () => {
      await summary.getByRole("link", { name: "Prawa użytkownika" }).click();
    });

    await test.step("Then that section of the full text is in view", async () => {
      await expect(page).toHaveURL(`${PRIVACY_PATH}#user-rights`);
      await expect(
        page.getByRole("heading", { level: 2, name: "Prawa użytkownika" }),
      ).toBeInViewport();
    });

    await test.step("When they go back to the top and skip the summary", async () => {
      await page.evaluate(() => window.scrollTo(0, 0));
      await summary
        .getByRole("link", { name: "Przejdź do pełnego dokumentu" })
        .click();
    });

    await test.step("Then the full text starts at the top of the window", async () => {
      await expect(page).toHaveURL(`${PRIVACY_PATH}#full-text`);
      await expect(
        page.getByRole("button", { name: TABLE_OF_CONTENTS }),
      ).toBeInViewport();
      await expect(
        summary.getByRole("heading", { level: 3 }).first(),
      ).not.toBeInViewport();
    });
  });

  test("Scenario: On a phone the table of contents opens on demand", async ({
    page,
  }) => {
    const toggle = page.getByRole("button", { name: TABLE_OF_CONTENTS });

    await test.step("Given a user opens the terms in a narrow window", async () => {
      await page.setViewportSize(NARROW_WINDOW);
      await openPage(page, "/terms");
    });

    await test.step("Then the table of contents is folded, so the text follows right after its button", async () => {
      await expect(toggle).toHaveAttribute("aria-expanded", "false");
      await expect(
        getTableOfContents(page).getByRole("link", {
          name: "I. Pojęcia ogólne",
        }),
      ).toBeHidden();

      const button = await toggle.boundingBox();
      const firstSection = await page
        .getByRole("heading", { level: 2, name: "I. Pojęcia ogólne" })
        .boundingBox();

      expect((firstSection?.y ?? 0) - (button?.y ?? 0)).toBeLessThan(120);
    });

    await test.step("When they open the table of contents and choose a section", async () => {
      await toggle.click();
      await getTableOfContents(page)
        .getByRole("link", { name: "VI. Prawa autorskie" })
        .click();
    });

    await test.step("Then that section is in view", async () => {
      await expect(page).toHaveURL("/terms#copyright");
      await expect(
        page.getByRole("heading", { level: 2, name: "VI. Prawa autorskie" }),
      ).toBeInViewport();
    });
  });

  test("Scenario: A link with an old Polish anchor opens at its section", async ({
    page,
  }) => {
    await test.step("When a visitor opens a link saved before the anchors became English", async () => {
      await page.goto(`${PRIVACY_PATH}#prawa-uzytkownika`);
    });

    await test.step("Then the address holds the English anchor and the section is in view", async () => {
      await expect(page).toHaveURL(`${PRIVACY_PATH}#user-rights`);
      await expect(
        page.getByRole("heading", { level: 2, name: "Prawa użytkownika" }),
      ).toBeInViewport();
    });
  });
});
