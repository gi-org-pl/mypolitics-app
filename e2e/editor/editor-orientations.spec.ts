import { expect, type Page, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { openPage } from "../layout/openPage";
import { DRAFT_ID, DRAFT_TITLE, draftWithItems } from "./draft.fixture";
import { seedDrafts } from "./seedDrafts";

startWithDecidedConsent();

// The draft lives in the browser: the scenario puts it there from a page of
// the app, then opens it on Podstawy, where the orientation pool is.
const openBasics = async (page: Page) => {
  await openPage(page, "/editor/not-a-draft");
  await seedDrafts(page, [draftWithItems]);
  await openPage(page, `/editor/${DRAFT_ID}`);
  await expect(
    page.getByRole("textbox", { name: "Tytuł quizu", exact: true }),
  ).toHaveValue(DRAFT_TITLE);
};

const pool = (page: Page) => page.getByRole("region", { name: "Orientacje" });

// The party logos of the asset library, answered in the browser: a manifest
// of two parties, and a plain square for every file.
const RAZEM_LOGO =
  "https://assets.mypolitics.pl/assets/library/party-razem.7c45234e.webp";
const PARTY_MANIFEST = {
  kind: "party",
  assets: [
    {
      id: "party-razem",
      file: "assets/library/party-razem.7c45234e.webp",
      mime: "image/webp",
      width: 512,
      height: 512,
      bytes: 9000,
      name: "Partia Razem",
      source: "https://partiarazem.pl/",
      licence: "official",
      background: "#870f57",
      added: "2026-12-12",
    },
    {
      id: "party-pis",
      file: "assets/library/party-pis.40dc337e.svg",
      mime: "image/svg+xml",
      width: 150,
      height: 150,
      bytes: 2848,
      name: "Prawo i Sprawiedliwość",
      source: "https://pis.org.pl/",
      licence: "official",
      background: "#263778",
      added: "2026-12-12",
    },
  ],
};
const serveLibrary = (page: Page) =>
  page.route("https://assets.mypolitics.pl/**", (route) =>
    route.request().url().endsWith("/manifest/party.json")
      ? route.fulfill({ json: PARTY_MANIFEST })
      : route.fulfill({
          contentType: "image/svg+xml",
          body: '<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512"><rect width="512" height="512" fill="#870f57"/></svg>',
        }),
  );

test.describe("Feature: Orientations of a quiz", () => {
  test("Scenario: An author adds an orientation with its avatar, renames it and deletes it", async ({
    page,
  }) => {
    // Given a draft open on Podstawy
    await openBasics(page);

    // When the author adds an orientation with a name, a colour and an
    // avatar: a figure with a rose
    await pool(page).getByRole("button", { name: "Nowa" }).click();
    const form = page.getByRole("dialog", { name: "Nowa orientacja" });
    await form.getByRole("textbox", { name: "Nazwa" }).fill("Rowerzysta");
    await form.getByRole("button", { name: /^Kolor / }).click();
    await page
      .getByRole("menuitemradio", { name: "Morski", exact: true })
      .click();
    await form
      .getByRole("radiogroup", { name: "Awatar" })
      .getByText("Postać", { exact: true })
      .click();
    await expect(form.getByText("Wygląd postaci")).toBeVisible();
    await form.getByRole("button", { name: "róża", exact: true }).click();
    await form.getByRole("button", { name: "Dodaj orientację" }).click();

    // Then the pool shows it
    await expect(form).toBeHidden();
    await expect(pool(page).getByText("Rowerzysta")).toBeVisible();

    // When the author opens it from the pool and renames it
    await pool(page).getByText("Rowerzysta").click();
    const edit = page.getByRole("dialog", { name: "Edytuj orientację" });
    await edit.getByRole("textbox", { name: "Nazwa" }).fill("Cyklista");
    await edit.getByRole("button", { name: "Zapisz" }).click();

    // Then the pool shows the new name, also after a reload
    await expect(pool(page).getByText("Cyklista")).toBeVisible();
    await expect(page.getByRole("status").first()).toHaveText(
      "Szkic · zapisano",
    );
    await page.reload();
    await expect(pool(page).getByText("Cyklista")).toBeVisible();

    // When the author opens it again, the avatar is the one chosen
    await pool(page).getByText("Cyklista").click();
    const reopened = page.getByRole("dialog", { name: "Edytuj orientację" });
    await expect(reopened.getByRole("radio", { name: "Postać" })).toBeChecked();
    await expect(
      reopened.getByRole("button", { name: "róża", exact: true }),
    ).toHaveAttribute("aria-pressed", "true");

    // And deletes it, sliding to confirm
    await reopened.getByRole("button", { name: "Usuń" }).click();
    const slider = page.getByRole("slider", { name: "Przesuń, aby usunąć" });
    await slider.focus();
    await page.keyboard.press("End");

    // Then it is gone from the pool
    await expect(pool(page).getByText("Cyklista")).toBeHidden();
  });

  test("Scenario: An author draws an orientation with an icon of the set", async ({
    page,
  }) => {
    // Given a draft open on Podstawy
    await openBasics(page);

    // When the author adds an orientation named Pacyfizm
    await pool(page).getByRole("button", { name: "Nowa" }).click();
    const form = page.getByRole("dialog", { name: "Nowa orientacja" });
    await form.getByRole("textbox", { name: "Nazwa" }).fill("Pacyfizm");

    // Then it is drawn with an icon, the best match for the name
    await expect(form.getByRole("radio", { name: "Ikona" })).toBeChecked();
    await expect(
      form
        .getByRole("group", { name: "Pasujące do nazwy „Pacyfizm”" })
        .getByRole("button", { name: "pacyfa" }),
    ).toHaveAttribute("aria-pressed", "true");

    // When the author looks for the dove by its English name and picks it
    await form.getByRole("searchbox", { name: "Szukaj ikony" }).fill("dove");
    const dove = form
      .getByRole("group", { name: "Ikony" })
      .getByRole("button", { name: "gołąb" });
    await dove.click();

    // Then the preview draws the dove on the orientation's colour
    await expect(dove).toHaveAttribute("aria-pressed", "true");
    const drawn = await dove.locator("img").getAttribute("src");
    expect(drawn).toMatch(/^data:image\/svg\+xml,/);
    await expect(
      form.getByRole("img", { name: "Podgląd awatara" }).locator("img").first(),
    ).toHaveAttribute("src", drawn ?? "");
    await form.getByRole("button", { name: "Dodaj orientację" }).click();
    await expect(form).toBeHidden();

    // When the author opens it again after a reload, the dove is the icon
    await expect(page.getByRole("status").first()).toHaveText(
      "Szkic · zapisano",
    );
    await page.reload();
    await pool(page).getByText("Pacyfizm").click();
    const reopened = page.getByRole("dialog", { name: "Edytuj orientację" });
    await expect(reopened.getByRole("radio", { name: "Ikona" })).toBeChecked();
    await expect(
      reopened
        .getByRole("group", { name: "Ikony" })
        .getByRole("button", { name: "gołąb" }),
    ).toHaveAttribute("aria-pressed", "true");
  });

  test("Scenario: An author draws an orientation with a party logo of the asset library", async ({
    page,
  }) => {
    await serveLibrary(page);

    // Given a draft open on Podstawy
    await openBasics(page);

    // When the author adds an orientation named Razem and chooses the party
    // tile
    await pool(page).getByRole("button", { name: "Nowa" }).click();
    const form = page.getByRole("dialog", { name: "Nowa orientacja" });
    await form.getByRole("textbox", { name: "Nazwa" }).fill("Razem");
    await form
      .getByRole("radiogroup", { name: "Awatar" })
      .getByText("Partia", { exact: true })
      .click();

    // Then sending it without a party asks for one
    await form.getByRole("button", { name: "Dodaj orientację" }).click();
    await expect(form.getByText("Wybierz partię.")).toBeVisible();

    // When the author picks the party the name suggests
    const razem = form
      .getByRole("group", { name: "Pasujące do nazwy „Razem”" })
      .getByRole("button", { name: "Partia Razem" });
    await razem.click();

    // Then the preview draws its logo, and the orientation is added
    await expect(razem).toHaveAttribute("aria-pressed", "true");
    await expect(
      form.getByRole("img", { name: "Podgląd awatara" }).locator("img").first(),
    ).toHaveAttribute("src", RAZEM_LOGO);
    await form.getByRole("button", { name: "Dodaj orientację" }).click();
    await expect(form).toBeHidden();

    // When the author opens it again after a reload, the party is the look
    await expect(page.getByRole("status").first()).toHaveText(
      "Szkic · zapisano",
    );
    await page.reload();
    await pool(page).getByText("Razem").click();
    const reopened = page.getByRole("dialog", { name: "Edytuj orientację" });
    await expect(reopened.getByRole("radio", { name: "Partia" })).toBeChecked();
    await expect(
      reopened
        .getByRole("group", { name: "Partie" })
        .getByRole("button", { name: "Partia Razem" }),
    ).toHaveAttribute("aria-pressed", "true");
  });
});
