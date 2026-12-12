import { expect, type Page, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { openPage } from "../layout/openPage";
import {
  DRAFT_TITLE,
  draftWithItems,
  READY_DRAFT_ID,
  readyDraft,
} from "./draft.fixture";
import { mockPublishApi } from "./mockPublishApi";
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

const openReadyDraft = async (page: Page) => {
  await openPage(page, "/editor/not-a-draft");
  await seedDrafts(page, [draftWithItems, readyDraft]);
  await openPage(page, `/editor/${READY_DRAFT_ID}`);
  await expect(
    page.getByRole("textbox", { name: "Tytuł quizu", exact: true }),
  ).toHaveValue(DRAFT_TITLE);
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
      await expect(page.getByRole("status").first()).toContainText("zapisano");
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
});
