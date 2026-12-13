import { expect, type Page, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { openPage } from "../layout/openPage";
import {
  DRAFT_TITLE,
  draftWithItems,
  READY_DRAFT_ID,
  readyDraft,
} from "./draft.fixture";
import { mockPublishApi, SURVEY_ID } from "./mockPublishApi";
import { seedDrafts } from "./seedDrafts";

startWithDecidedConsent();

const LOGO_ADDRESS = "https://cdn.example.com/logo.svg";
const LOGO_SVG =
  '<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512"><rect width="512" height="512" fill="#4E8EAC"/></svg>';

// The images the admin points at are answered in the browser.
const serveImages = (page: Page) =>
  page.route("https://cdn.example.com/**", (route) =>
    route.fulfill({ contentType: "image/svg+xml", body: LOGO_SVG }),
  );

// The drafts in the browser's store, as one JSON text.
// The save line under the title already reads "saved" before an edit has
// started saving, so it cannot tell when the edit has reached the store.
const readStoredDrafts = (page: Page) =>
  page.evaluate(
    () =>
      new Promise<string>((resolve, reject) => {
        const open = indexedDB.open("mypolitics-quiz-drafts");

        open.onerror = () => reject(open.error);
        open.onsuccess = () => {
          const db = open.result;
          const read = db
            .transaction("drafts", "readonly")
            .objectStore("drafts")
            .getAll();

          read.onerror = () => reject(read.error);
          read.onsuccess = () => {
            db.close();
            resolve(JSON.stringify(read.result));
          };
        };
      }),
  );

const openReadyDraft = async (page: Page) => {
  await openPage(page, "/editor/not-a-draft");
  await seedDrafts(page, [draftWithItems, readyDraft]);
  await openPage(page, `/editor/${READY_DRAFT_ID}`);
  await expect(
    page.getByRole("textbox", { name: "Tytuł quizu", exact: true }),
  ).toHaveValue(DRAFT_TITLE);
};

const sendForReview = async (page: Page) => {
  await page.getByRole("button", { name: "Wyślij do sprawdzenia" }).click();
  await page
    .getByRole("dialog", { name: "Wysłać quiz do sprawdzenia?" })
    .getByRole("button", { name: "Wyślij do sprawdzenia" })
    .click();
};

test.describe("Feature: Logo and banner of a quiz", () => {
  test("Scenario: An admin gives the quiz a logo address and the draft keeps it", async ({
    page,
  }) => {
    await mockPublishApi(page, { roles: ["CREATOR", "ADMIN"] });
    await serveImages(page);
    const logoField = () =>
      page
        .getByRole("region", { name: "Obrazy" })
        .getByRole("textbox", { name: "Logo (opcjonalnie)" });

    await test.step("Given an admin with a ready draft", async () => {
      await openReadyDraft(page);
      await expect(logoField()).toHaveValue("");
    });

    await test.step("When the admin pastes an https address for the logo", async () => {
      await logoField().fill(LOGO_ADDRESS);
      await expect(
        page
          .getByRole("region", { name: "Obrazy" })
          .getByRole("img", { name: "Logo (opcjonalnie)" }),
      ).toBeVisible();
      await expect
        .poll(async () => (await readStoredDrafts(page)).includes(LOGO_ADDRESS))
        .toBe(true);
    });

    await test.step("Then the field and the image are there again after a reload", async () => {
      await page.reload();
      await expect(logoField()).toHaveValue(LOGO_ADDRESS);
      await expect(
        page
          .getByRole("region", { name: "Obrazy" })
          .getByRole("img", { name: "Logo (opcjonalnie)" }),
      ).toBeVisible();
    });
  });

  test("Scenario: An address that is not https is refused", async ({
    page,
  }) => {
    await mockPublishApi(page, { roles: ["CREATOR", "ADMIN"] });

    await openReadyDraft(page);
    await page
      .getByRole("textbox", { name: "Baner (opcjonalnie)" })
      .fill("http://cdn.example.com/banner.png");

    await expect(
      page.getByText("Adres musi zaczynać się od https://"),
    ).toBeVisible();
  });

  test("Scenario: A creator who is not an admin does not see the logo and banner", async ({
    page,
  }) => {
    await mockPublishApi(page);

    await openReadyDraft(page);

    await expect(page.getByRole("region", { name: "Języki" })).toBeVisible();
    await expect(page.getByRole("region", { name: "Obrazy" })).toHaveCount(0);
    await expect(
      page.getByRole("textbox", { name: "Logo (opcjonalnie)" }),
    ).toHaveCount(0);
  });

  test("Scenario: An admin edits the logo of a draft that is linked to a survey and it reaches the API", async ({
    page,
  }) => {
    const api = await mockPublishApi(page);
    await serveImages(page);

    await test.step("Given a quiz a creator sent and withdrew, so its draft is linked to a survey", async () => {
      await openReadyDraft(page);
      await sendForReview(page);
      await expect(page.getByText("Quiz czeka na sprawdzenie")).toBeVisible();
      await page.getByRole("button", { name: "Wycofaj, aby edytować" }).click();
      await page
        .getByRole("dialog", { name: "Wycofać quiz ze sprawdzania?" })
        .getByRole("button", { name: "Wycofaj", exact: true })
        .click();
      await expect(
        page.getByRole("textbox", { name: "Tytuł quizu", exact: true }),
      ).not.toHaveAttribute("readonly", "");
    });

    await test.step("When the account is an admin who pastes a logo address and sends the draft", async () => {
      api.setRoles(["CREATOR", "ADMIN"]);
      await page.reload();
      const images = page.getByRole("region", { name: "Obrazy" });
      await images
        .getByRole("textbox", { name: "Logo (opcjonalnie)" })
        .fill(LOGO_ADDRESS);
      await expect(
        images.getByRole("img", { name: "Logo (opcjonalnie)" }),
      ).toBeVisible();
      await expect(page.getByRole("status").first()).toContainText("zapisano");
      await sendForReview(page);
    });

    await test.step("Then the API changed the same survey with the logo, and made no new one", async () => {
      await expect(page.getByText("Quiz czeka na sprawdzenie")).toBeVisible();
      expect(
        api.writes.filter(
          ({ method, path }) => method === "POST" && path === "/survey",
        ),
      ).toHaveLength(1);
      const patched = api.writes.find(
        ({ method, path }) =>
          method === "PATCH" && path === `/survey/${SURVEY_ID}`,
      );

      expect(patched?.body).toMatchObject({ logoUrl: LOGO_ADDRESS });
    });
  });
});
