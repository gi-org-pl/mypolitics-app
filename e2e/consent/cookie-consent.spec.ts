import { expect, type Page, type Request, test } from "@playwright/test";

import { openPage } from "../layout/openPage";

// A clean browser: no choice stored yet.
test.use({ storageState: { cookies: [], origins: [] } });

const QUESTION = "Cenimy Twoją prywatność";
const PREFERENCES = "Cele przetwarzania Twoich danych";
// The fonts of the app come from Google Fonts on every page, whatever the
// choice; they set no cookies and are not part of the consent.
const FONT_HOSTS = ["fonts.googleapis.com", "fonts.gstatic.com"];
// The images of the quizzes' orientations (identities, parties, candidates)
// that the quiz cards show are stored on these hosts, as the quizzes' data
// names them; they are content of the page, set no cookies and are not part
// of the consent either.
const QUIZ_IMAGE_HOSTS = [
  "files.mypolitics.pl",
  "fra1.digitaloceanspaces.com",
  "orlow.fra1.digitaloceanspaces.com",
  "orlow.fra1.cdn.digitaloceanspaces.com",
  "mypolitics-cdn.s3-eu-central-1.amazonaws.com",
];

const getDialog = (page: Page, name: string) =>
  page.getByRole("dialog", { name });

// Every request of the page to another site than the app, its fonts and the
// images of its quizzes.
const recordThirdPartyRequests = (page: Page) => {
  const requests: string[] = [];

  page.on("request", (request: Request) => {
    const { hostname } = new URL(request.url());
    // The app's own API is not a third party: the session is read from it
    // on every page, before and without any consent.
    const isApp =
      hostname === "localhost" ||
      hostname === "127.0.0.1" ||
      hostname === "api.mypolitics.pl";

    if (
      !isApp &&
      !FONT_HOSTS.includes(hostname) &&
      !QUIZ_IMAGE_HOSTS.includes(hostname)
    )
      requests.push(request.url());
  });

  return requests;
};

// The page is ready for the first visit: the footer is there, the dialog
// is up. The shared `openPage` waits for the fonts as well.
const openFirstVisit = async (page: Page, path: string) => {
  await openPage(page, path);
  await expect(getDialog(page, QUESTION)).toBeVisible();
};

test.describe("Feature: Cookie consent", () => {
  test("Scenario: A first-time visitor refuses all", async ({ page }) => {
    const thirdParty = recordThirdPartyRequests(page);

    await test.step("Given a visitor opens the app for the first time", async () => {
      await openFirstVisit(page, "/");
    });

    await test.step("Then they are asked about cookies, and nothing optional is loaded", async () => {
      expect(thirdParty).toEqual([]);
    });

    await test.step("When they refuse all", async () => {
      await getDialog(page, QUESTION)
        .getByRole("button", { name: "Odrzucam wszystkie" })
        .click();
    });

    await test.step("Then the question is gone, also after a reload", async () => {
      await expect(getDialog(page, QUESTION)).toBeHidden();
      await page.reload();
      await expect(page.getByRole("contentinfo")).toBeVisible();
      await expect(getDialog(page, QUESTION)).toBeHidden();
      expect(thirdParty).toEqual([]);
    });
  });

  test("Scenario: A visitor chooses in the preferences, then changes their mind from the footer", async ({
    page,
  }) => {
    const preferences = getDialog(page, PREFERENCES);
    const analytics = preferences.getByRole("switch", {
      name: "Google Analytics 4",
    });

    await test.step("Given a visitor opens the preferences from the question", async () => {
      await openFirstVisit(page, "/");
      await getDialog(page, QUESTION)
        .getByRole("button", { name: "Ustawienia preferencji" })
        .click();
    });

    await test.step("Then every script is off", async () => {
      await expect(analytics).not.toBeChecked();
    });

    await test.step("When they switch analytics on and accept the selection", async () => {
      await analytics.click();
      await preferences
        .getByRole("button", { name: "Akceptuję wybrane" })
        .click();
    });

    await test.step("Then the dialog is gone", async () => {
      await expect(preferences).toBeHidden();
    });

    await test.step("When they open the cookie settings from the footer after a reload", async () => {
      await page.reload();
      await page
        .getByRole("contentinfo")
        .getByRole("button", { name: "Ustawienia cookies" })
        .click();
    });

    await test.step("Then the preferences open with the saved choice and the close button, and close without a change", async () => {
      await expect(preferences).toBeVisible();
      await expect(analytics).toBeChecked();
      await preferences.getByRole("button", { name: "Zamknij" }).click();
      await expect(preferences).toBeHidden();
    });
  });

  test("Scenario: A visitor reads about cookies from the question", async ({
    page,
  }) => {
    await test.step("Given a visitor is asked about cookies on a phone", async () => {
      await page.setViewportSize({ width: 360, height: 740 });
      await openFirstVisit(page, "/");
    });

    await test.step("When they follow the link to the privacy policy", async () => {
      await getDialog(page, QUESTION)
        .getByRole("link", { name: "polityce prywatności" })
        .click();
    });

    await test.step("Then the policy is open at its cookies section, and the question waits", async () => {
      await expect(page).toHaveURL("/privacy#uzywane-pliki-cookies");
      await expect(getDialog(page, QUESTION)).toBeHidden();
      await expect(
        page.getByRole("heading", { name: "Używane pliki cookies" }),
      ).toBeVisible();
    });

    await test.step("When they go back to the home page", async () => {
      await page.goBack();
    });

    await test.step("Then the question is asked again", async () => {
      await expect(getDialog(page, QUESTION)).toBeVisible();
    });
  });

  test("Scenario: A visitor reads about cookies from the preferences", async ({
    page,
  }) => {
    const preferences = getDialog(page, PREFERENCES);

    await test.step("Given a visitor opens the preferences from the question", async () => {
      await openFirstVisit(page, "/");
      await getDialog(page, QUESTION)
        .getByRole("button", { name: "Ustawienia preferencji" })
        .click();
    });

    await test.step("When they follow the link to the privacy policy", async () => {
      await preferences
        .getByRole("link", { name: "polityce prywatności" })
        .click();
    });

    await test.step("Then the policy is open at its cookies section, with no dialog over it", async () => {
      await expect(page).toHaveURL("/privacy#uzywane-pliki-cookies");
      await expect(preferences).toBeHidden();
      await expect(getDialog(page, QUESTION)).toBeHidden();
    });
  });
});
