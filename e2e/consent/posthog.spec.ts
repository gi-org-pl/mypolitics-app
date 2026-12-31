import { expect, type Page, test } from "@playwright/test";

import { openPage } from "../layout/openPage";
import { mockResultsApi } from "../results/mockResultsApi";
import { RESULT_ID } from "../results/result.fixture";
import { mockPosthog, readPosthogStorage } from "./mockPosthog";

// A clean browser: no choice stored yet.
test.use({ storageState: { cookies: [], origins: [] } });

const switchPosthog = async (page: Page) => {
  const preferences = page.getByRole("dialog", {
    name: "Cele przetwarzania Twoich danych",
  });

  await preferences.getByRole("switch", { name: "PostHog" }).click();
  await preferences.getByRole("button", { name: "Akceptuję wybrane" }).click();
  await expect(preferences).toBeHidden();
};

const openTerms = async (page: Page) => {
  await page
    .getByRole("contentinfo")
    .getByRole("link", { name: "Regulamin" })
    .click();
  await expect(page).toHaveURL(/\/terms$/);
};

test.describe("Feature: PostHog behind cookie consent", () => {
  test("Scenario: PostHog is told of a result opened, never which, and only while it is allowed", async ({
    page,
  }) => {
    const requests = await mockPosthog(page);

    await test.step("Given a visitor opens a shared result, and PostHog is told nothing", async () => {
      await mockResultsApi(page);
      await openPage(page, `/results/${RESULT_ID}`);
      expect(requests).toEqual([]);
      expect(await readPosthogStorage(page)).toEqual([]);
    });

    await test.step("When they allow PostHog alone in the preferences", async () => {
      await page
        .getByRole("dialog", { name: "Cenimy Twoją prywatność" })
        .getByRole("button", { name: "Ustawienia preferencji" })
        .click();
      await switchPosthog(page);
    });

    await test.step("Then the result view is reported, and nothing that leaves the browser names the result", async () => {
      await expect
        .poll(() =>
          requests
            .flatMap(({ events }) => events)
            .map(({ event }) => event)
            .sort(),
        )
        .toEqual(["results_view", "virtual_page_view"]);
      expect(JSON.stringify(requests)).not.toContain(RESULT_ID);
      expect(await readPosthogStorage(page)).not.toEqual([]);
    });

    await test.step("When they switch PostHog off in the cookie settings", async () => {
      await page
        .getByRole("contentinfo")
        .getByRole("button", { name: "Ustawienia cookies" })
        .click();
      await switchPosthog(page);
    });

    await test.step("Then the browser keeps nothing of it, and the next page is not reported", async () => {
      await expect.poll(() => readPosthogStorage(page)).toEqual([]);

      const told = requests.length;

      await openTerms(page);
      expect(requests).toHaveLength(told);
      expect(await readPosthogStorage(page)).toEqual([]);
    });
  });
});
