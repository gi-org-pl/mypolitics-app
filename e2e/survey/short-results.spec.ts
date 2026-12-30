import { readFile } from "node:fs/promises";
import { type Download, expect, type Page, test } from "@playwright/test";
import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { openPage } from "../layout/openPage";
import { mockEuropeanElectionApi } from "./mockEuropeanElectionApi";
import { expectShortResults } from "./openFullResult";
import { EUROPEAN_ELECTION_SLUG } from "./survey-european-election.fixture";

startWithDecidedConsent();

// The debug panel fills the quiz as one of its committees, so what the card
// says is known.
const QUIZ_NAME = "#EuroWyborczy2024";
const FILE_NAME = "mypolitics-eurowyborczy-2024.png";
const COMMITTEE = "Trzecia Droga";
const RESULT_ADDRESS = /\/results\/[0-9a-f-]{36}$/;
const RESULTS_SCRIPT_ADDRESS = /\/assets\/results\._resultId-[^/]*\.js$/;
const PNG_SIGNATURE = "89504e470d0a1a0a";
const PICTURE_WIDTH = 1080;
const DRAW_TIMEOUT_MS = 30_000;

const getButton = (page: Page, name: string) =>
  page.getByRole("main").getByRole("button", { name, exact: true });

const getCard = (page: Page) =>
  page.getByRole("main").getByTestId("short-results-card");

const getStartLink = (page: Page) =>
  page.getByRole("link", { name: "Rozwiąż quiz" }).first();

// A finished quiz with the loader over: the short card is on screen.
const finishQuiz = async (page: Page, tags?: string[]) => {
  await mockEuropeanElectionApi(page, tags);
  await openPage(page, `/surveys/${EUROPEAN_ELECTION_SLUG}?debug`);

  const panel = page.getByRole("complementary", { name: "Panel debugowania" });

  await panel.getByRole("button", { name: "Odpowiadaj jako" }).click();
  await page
    .getByRole("menuitemradio", { name: COMMITTEE, exact: true })
    .click();
  await panel.getByRole("button", { name: "Wypełnij do końca" }).click();
  await expect(
    page.getByRole("heading", { name: "Twoja tożsamość" }),
  ).toBeVisible();
  await getButton(page, "Pomiń").click();
  await expect(
    page.getByRole("heading", { name: "Zapisz swoje wyniki!" }),
  ).toBeVisible();
  await getButton(page, "Pomiń").click();
  await expectShortResults(page);
};

const readPicture = async (download: Download) => {
  const picture = await readFile(await download.path());

  return {
    picture,
    signature: picture.subarray(0, 8).toString("hex"),
    width: picture.readUInt32BE(16),
    height: picture.readUInt32BE(20),
  };
};

test.describe("Feature: The short results card", () => {
  test.describe.configure({ timeout: 120_000 });

  test("Scenario: A taker downloads the card and goes on to the full result", async ({
    page,
  }) => {
    const sent: string[] = [];
    let cardPicture: Buffer;

    await test.step(`Given a user finished the quiz as "${COMMITTEE}"`, async () => {
      await finishQuiz(page);
    });

    await test.step("Then the card names the committee, the closest committees and the quiz", async () => {
      const card = getCard(page);

      await expect(card.getByTestId("short-results-identity")).toContainText(
        COMMITTEE,
      );
      await expect(card.getByTestId("short-results-matches")).toContainText(
        COMMITTEE,
      );
      await expect(card.getByTestId("short-results-branding")).toContainText(
        QUIZ_NAME,
      );
    });

    await test.step('When they press "Pobierz", then a picture is saved, named after the quiz and not after the result', async () => {
      page.on("request", (request) => {
        if (request.method() !== "GET") sent.push(request.url());
      });

      const [download] = await Promise.all([
        page.waitForEvent("download", { timeout: DRAW_TIMEOUT_MS }),
        getButton(page, "Pobierz").click(),
      ]);

      expect(download.suggestedFilename()).toBe(FILE_NAME);

      const { picture, signature, width, height } = await readPicture(download);

      cardPicture = picture;

      expect(signature).toBe(PNG_SIGNATURE);
      expect(width).toBe(PICTURE_WIDTH);
      expect(height).toBeGreaterThanOrEqual(PICTURE_WIDTH);
    });

    await test.step("And nothing was sent anywhere, and there is no message", async () => {
      expect(sent).toEqual([]);
      await expect(page.getByRole("main").getByRole("alert")).toHaveCount(0);
      await expect(getButton(page, "Pobierz")).toBeEnabled();
    });

    await test.step("When they reload the page", async () => {
      await page.reload();
    });

    await test.step("Then they see the same card again", async () => {
      await expectShortResults(page);
      await expect(
        getCard(page).getByTestId("short-results-identity"),
      ).toContainText(COMMITTEE);
    });

    await test.step('When they press "Zobacz pełne wyniki"', async () => {
      await getButton(page, "Zobacz pełne wyniki").click();
    });

    await test.step("Then they land on the full result", async () => {
      await expect(page).toHaveURL(RESULT_ADDRESS);
      await expect(
        page.getByRole("heading", { level: 1, name: COMMITTEE, exact: true }),
      ).toBeVisible();
    });

    await test.step("When they download the picture from the band over it, then it is the one the card gave", async () => {
      const [download] = await Promise.all([
        page.waitForEvent("download", { timeout: DRAW_TIMEOUT_MS }),
        page
          .getByTestId("results-quiz-band")
          .getByRole("button", { name: "Pobierz skrócone wyniki jako obrazek" })
          .click(),
      ]);

      expect(download.suggestedFilename()).toBe(FILE_NAME);

      const { picture } = await readPicture(download);

      expect(picture.equals(cardPicture)).toBe(true);
    });

    await test.step("And nothing of the card stays on the page", async () => {
      await expect(page.getByTestId("short-results-card")).toHaveCount(0);
    });
  });

  test("Scenario: A taker downloads the card of a quiz a programme paid for", async ({
    page,
  }) => {
    await test.step("Given a user finished a quiz with a funding tag", async () => {
      await finishQuiz(page, ["funding-fm"]);
    });

    await test.step("Then the card ends with the signs of the programme, and its description names it", async () => {
      const card = getCard(page);

      await expect(
        card.getByTestId("short-results-funding").locator("img"),
      ).toBeVisible();
      await expect(card).toHaveAttribute(
        "aria-label",
        /w ramach Rządowego Programu Fundusz Młodzieżowy/,
      );
    });

    await test.step('When they press "Pobierz", then a picture of the card is saved', async () => {
      const [download] = await Promise.all([
        page.waitForEvent("download", { timeout: DRAW_TIMEOUT_MS }),
        getButton(page, "Pobierz").click(),
      ]);
      const { signature, width, height } = await readPicture(download);

      expect(signature).toBe(PNG_SIGNATURE);
      expect(width).toBe(PICTURE_WIDTH);
      expect(height).toBeGreaterThanOrEqual(PICTURE_WIDTH);
    });
  });

  test("Scenario: A taker leaves the card by the menu and takes the quiz again", async ({
    page,
  }) => {
    await test.step("Given a user finished the quiz and sees the card", async () => {
      await finishQuiz(page);
    });

    await test.step("When they open the list of quizzes from the menu, and the quiz from the list", async () => {
      await page
        .getByRole("banner")
        .getByRole("link", { name: "Quizy", exact: true })
        .click();
      await expect(page).toHaveURL("/quizzes");
      await page
        .getByRole("main")
        .locator(`a[href="/quizzes/${EUROPEAN_ELECTION_SLUG}"]`)
        .first()
        .click();
      await expect(page).toHaveURL(`/quizzes/${EUROPEAN_ELECTION_SLUG}`);
    });

    await test.step("Then the quiz is not offered to be continued", async () => {
      await expect(getStartLink(page)).toBeVisible();
      await expect(
        page.getByRole("link", { name: "Kontynuuj quiz" }),
      ).toHaveCount(0);
    });

    await test.step("When they start it, then a new attempt begins, without the card", async () => {
      await getStartLink(page).click();
      await expect(page).toHaveURL(`/surveys/${EUROPEAN_ELECTION_SLUG}`);
      await expect(
        page.getByRole("progressbar", { name: "Postęp quizu" }),
      ).toBeVisible();
      await expect(getCard(page)).toHaveCount(0);
    });
  });

  test("Scenario: The picture cannot be made", async ({ page }) => {
    await test.step("Given a browser that cannot save a drawing", async () => {
      await page.addInitScript(() => {
        HTMLCanvasElement.prototype.toBlob = (callback) => callback(null);
      });
    });

    await test.step("And a user finished the quiz", async () => {
      await finishQuiz(page);
    });

    await test.step('When they press "Pobierz"', async () => {
      await getButton(page, "Pobierz").click();
    });

    await test.step("Then they read that it did not work, and can try again", async () => {
      await expect(page.getByRole("main").getByRole("alert")).toHaveText(
        "Nie udało się pobrać obrazka. Spróbuj ponownie.",
        { timeout: DRAW_TIMEOUT_MS },
      );
      await expect(getButton(page, "Pobierz")).toBeEnabled();
    });

    await test.step("And the full result opens as usual", async () => {
      await getButton(page, "Zobacz pełne wyniki").click();
      await expect(page).toHaveURL(RESULT_ADDRESS);
    });
  });

  test("Scenario: The full result fails to load and the taker finds the card again", async ({
    page,
  }) => {
    let failedLoads = 0;

    await test.step("Given a user finished the quiz and sees the card", async () => {
      await finishQuiz(page);
    });

    await test.step("And the script of the results page fails to load once", async () => {
      await page.route(RESULTS_SCRIPT_ADDRESS, (route) => {
        if (failedLoads > 0) return route.continue();

        failedLoads += 1;

        return route.abort();
      });
    });

    await test.step('When they press "Zobacz pełne wyniki"', async () => {
      await getButton(page, "Zobacz pełne wyniki").click();
    });

    await test.step("Then the page reloads on the quiz, and they see the same card again", async () => {
      await expectShortResults(page);
      expect(failedLoads).toBe(1);
      await expect(page).toHaveURL(`/surveys/${EUROPEAN_ELECTION_SLUG}?debug`);
      await expect(
        getCard(page).getByTestId("short-results-identity"),
      ).toContainText(COMMITTEE);
    });

    await test.step("And the full result opens when they press the button again", async () => {
      await getButton(page, "Zobacz pełne wyniki").click();
      await expect(page).toHaveURL(RESULT_ADDRESS);
    });
  });
});
