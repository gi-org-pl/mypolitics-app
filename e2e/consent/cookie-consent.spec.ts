import { expect, type Page, type Request, test } from "@playwright/test";

import { openPage } from "../layout/openPage";

// A clean browser: no choice stored yet.
test.use({ storageState: { cookies: [], origins: [] } });

const BANNER_NAME = "Pliki cookies";
// The fonts of the app come from Google Fonts on every page, whatever the
// choice; they set no cookies and are not part of the consent.
const FONT_HOSTS = ["fonts.googleapis.com", "fonts.gstatic.com"];

const getBanner = (page: Page) =>
  page.getByRole("region", { name: BANNER_NAME });

// Every request of the page to another site than the app and its fonts.
const recordThirdPartyRequests = (page: Page) => {
  const requests: string[] = [];

  page.on("request", (request: Request) => {
    const { hostname } = new URL(request.url());
    const isApp = hostname === "localhost" || hostname === "127.0.0.1";

    if (!isApp && !FONT_HOSTS.includes(hostname)) requests.push(request.url());
  });

  return requests;
};

test.describe("Feature: Cookie consent", () => {
  test("Scenario: A first-time visitor refuses what is optional", async ({
    page,
  }) => {
    const thirdParty = recordThirdPartyRequests(page);

    await test.step("Given a visitor opens the app for the first time", async () => {
      await openPage(page, "/");
    });

    await test.step("Then they are asked about cookies, and nothing optional is loaded", async () => {
      await expect(getBanner(page)).toBeVisible();
      expect(thirdParty).toEqual([]);
    });

    await test.step("When they refuse what is optional", async () => {
      await getBanner(page)
        .getByRole("button", { name: "Odrzucam opcjonalne" })
        .click();
    });

    await test.step("Then the question is gone, also after a reload", async () => {
      await expect(getBanner(page)).toBeHidden();
      await page.reload();
      await expect(page.getByRole("contentinfo")).toBeVisible();
      await expect(getBanner(page)).toBeHidden();
      expect(thirdParty).toEqual([]);
    });
  });

  test("Scenario: A visitor accepts all, then changes their mind from the footer", async ({
    page,
  }) => {
    const settings = page.getByRole("dialog");
    const analytics = settings.getByRole("checkbox", { name: "Analityczne" });

    await test.step("Given a visitor accepts all cookies", async () => {
      await openPage(page, "/");
      await getBanner(page)
        .getByRole("button", { name: "Akceptuję wszystkie" })
        .click();
      await expect(getBanner(page)).toBeHidden();
    });

    await test.step("When they open the cookie settings from the footer", async () => {
      await page
        .getByRole("contentinfo")
        .getByRole("button", { name: "Ustawienia cookies" })
        .click();
    });

    await test.step("Then analytics is on, and the necessary cookies cannot be switched off", async () => {
      await expect(analytics).toBeChecked();
      await expect(
        settings.getByRole("checkbox", { name: "Niezbędne" }),
      ).toBeDisabled();
    });

    await test.step("When they switch analytics off and save", async () => {
      await analytics.click();
      await settings.getByRole("button", { name: "Zapisz wybór" }).click();
    });

    await test.step("Then the settings close, and show analytics off when opened again", async () => {
      await expect(settings).toBeHidden();
      await page.reload();
      await page
        .getByRole("contentinfo")
        .getByRole("button", { name: "Ustawienia cookies" })
        .click();
      await expect(analytics).not.toBeChecked();
    });
  });

  test("Scenario: A visitor reads about cookies from the question", async ({
    page,
  }) => {
    await test.step("Given a visitor is asked about cookies on a phone", async () => {
      await page.setViewportSize({ width: 360, height: 740 });
      await openPage(page, "/");
    });

    await test.step("When they follow the link to the privacy policy", async () => {
      await getBanner(page)
        .getByRole("link", { name: "Więcej w polityce prywatności" })
        .click();
    });

    await test.step("Then the address names the cookies section of the policy", async () => {
      await expect(page).toHaveURL("/privacy#uzywane-pliki-cookies");
    });
  });
});
