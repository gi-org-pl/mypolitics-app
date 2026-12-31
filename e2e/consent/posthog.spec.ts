import { expect, test } from "@playwright/test";

import { POSTHOG_HOST } from "../../src/constants/posthog";
import { openPage } from "../layout/openPage";
import { mockAnalytics } from "./mockAnalytics";

// A clean browser: no choice stored yet.
test.use({ storageState: { cookies: [], origins: [] } });

test.describe("Feature: PostHog in a build without its project", () => {
  test("Scenario: A visitor who accepts everything never meets PostHog", async ({
    page,
    context,
  }) => {
    const requests: string[] = [];
    const scripts: Promise<string>[] = [];

    page.on("request", (request) => requests.push(request.url()));
    // The body of a script is gone when the page opened another one meanwhile.
    page.on("response", (response) => {
      if (response.request().resourceType() === "script" && response.ok())
        scripts.push(response.text().catch(() => ""));
    });
    await mockAnalytics(page);

    await test.step("Given a visitor accepts everything and goes on to the quizzes", async () => {
      await openPage(page, "/");
      await page
        .getByRole("dialog", { name: "Cenimy Twoją prywatność" })
        .getByRole("button", { name: "Akceptuję wszystkie" })
        .click();
      await openPage(page, "/quizzes");
    });

    await test.step("Then the cookie settings do not name it", async () => {
      await page
        .getByRole("contentinfo")
        .getByRole("button", { name: "Ustawienia cookies" })
        .click();

      const preferences = page.getByRole("dialog", {
        name: "Cele przetwarzania Twoich danych",
      });

      await expect(preferences.getByRole("switch")).toHaveCount(2);
      await expect(preferences.getByText("PostHog")).toHaveCount(0);
    });

    await test.step("And nothing of it is downloaded, asked or kept", async () => {
      const kept = await page.evaluate(() => [
        ...Object.keys(localStorage),
        ...Object.keys(sessionStorage),
      ]);
      const cookies = (await context.cookies()).map(({ name }) => name);

      expect(
        requests.filter((url) => new URL(url).host.includes("posthog")),
      ).toEqual([]);

      const code = (await Promise.all(scripts)).filter(Boolean);

      expect(code.length).toBeGreaterThan(0);
      expect(code.filter((text) => text.includes(POSTHOG_HOST))).toEqual([]);
      expect(
        [...kept, ...cookies].filter((name) => /^(__)?ph_/.test(name)),
      ).toEqual([]);
    });
  });
});
