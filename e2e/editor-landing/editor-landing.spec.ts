import { expect, type Page, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { openPage } from "../layout/openPage";

startWithDecidedConsent();

// The landing pages of the quiz editor: the general one and one for each kind
// of author, each with its band, its example quizzes, how a quiz is made and
// the start of a new quiz. Signing in before the new quiz is
// ../account/create-quiz-sign-in.spec.ts.
const PAGES = [
  {
    path: "/create",
    title: "Stwórz własny quiz | myPolitics",
    heading: "Twój quiz na myPolitics",
  },
  {
    path: "/create/organisations",
    title: "Quiz dla organizacji | myPolitics",
    heading: "Quiz dla Waszej organizacji",
  },
  {
    path: "/create/creators",
    title: "Quiz dla twórców | myPolitics",
    heading: "Quiz dla Twoich odbiorców",
  },
  {
    path: "/create/youth-councils",
    title: "Quiz dla rady młodzieżowej | myPolitics",
    heading: "Quiz dla młodzieżowej rady",
  },
  {
    path: "/create/teachers",
    title: "Quiz na lekcję | myPolitics",
    heading: "Quiz na Twoją lekcję",
  },
];
const CREATE = "Stwórz quiz";
const SIGN_IN_DIALOG = "Najpierw zaloguj się";
const WAYS = "Z pomocą AI albo od zera";
const REPORT = /^Raport z\szebranych wyników$/;
const NARROW_WINDOW = { width: 360, height: 740 };

const getTitle = (page: Page, name: string) =>
  page.getByRole("heading", { level: 1, name });

const expectNoSideScroll = async (page: Page) => {
  const { scrollWidth, clientWidth } = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));

  expect(scrollWidth).toBeLessThanOrEqual(clientWidth);
};

test.describe("Feature: The landing pages of the quiz editor", () => {
  for (const landing of PAGES) {
    test(`Scenario: A visitor reads ${landing.path} on a phone`, async ({
      page,
    }) => {
      await test.step(`Given a visitor opens ${landing.path} on a phone`, async () => {
        await page.setViewportSize(NARROW_WINDOW);
        await openPage(page, landing.path);
      });

      await test.step("Then they see the page's band with the start, the ways to make a quiz, and no side scroll", async () => {
        await expect(page).toHaveTitle(landing.title);
        await expect(getTitle(page, landing.heading)).toBeVisible();
        await expect(
          page.getByRole("main").getByRole("link", { name: CREATE }).first(),
        ).toBeVisible();
        await expect(page.getByRole("region", { name: WAYS })).toBeAttached();
        await expectNoSideScroll(page);
      });
    });
  }

  test("Scenario: A teacher finds their page from the general one and starts a quiz", async ({
    page,
  }) => {
    await test.step("Given a signed-out visitor on the general landing page", async () => {
      await page.setViewportSize({ width: 1280, height: 900 });
      await openPage(page, "/create");
    });

    await test.step("When they follow the teachers' card", async () => {
      await page
        .getByRole("region", { name: "Dla kogo" })
        .getByRole("link", { name: /^Nauczyciele/ })
        .click();
    });

    await test.step("Then the teachers' page opens with its example quizzes", async () => {
      await expect(page).toHaveURL("/create/teachers");
      await expect(getTitle(page, "Quiz na Twoją lekcję")).toBeVisible();
      await expect(
        page
          .getByRole("region", { name: "Pomysły na lekcję" })
          .getByRole("heading", { name: "Kim jesteś w „Lalce”?" }),
      ).toBeVisible();
    });

    await test.step(`When they press "${CREATE}" in the band`, async () => {
      await page
        .getByRole("main")
        .getByRole("link", { name: CREATE })
        .first()
        .click();
    });

    await test.step("Then a dialog asks them to sign in first", async () => {
      await expect(
        page.getByRole("dialog", { name: SIGN_IN_DIALOG }),
      ).toBeVisible();
    });
  });

  test("Scenario: A visitor makes the example quiz on the page in both ways", async ({
    page,
  }) => {
    const section = page.getByRole("region", { name: WAYS });
    const send = section.getByRole("button", { name: "Wyślij do sprawdzenia" });

    await test.step("Given a visitor on a phone reaches the ways to make a quiz", async () => {
      await page.setViewportSize(NARROW_WINDOW);
      await openPage(page, "/create");
      await section.scrollIntoViewIfNeeded();
      await expect(
        section.getByRole("radio", { name: /^Z pomocą AI/ }),
      ).toBeChecked();
      await expect(send).toBeDisabled();
    });

    await test.step("When they paste the reply of the AI assistant", async () => {
      await section.getByRole("button", { name: "Wklej odpowiedź AI" }).click();
    });

    await test.step("Then the whole quiz is there and can be sent", async () => {
      await expect(section.getByText("Przykładowy wynik")).toBeVisible();
      await expect(send).toBeEnabled();
      await expectNoSideScroll(page);
    });

    await test.step("When they start from an empty quiz and add its pieces one by one", async () => {
      await section.getByText("Samodzielnie").click();
      await expect(send).toBeDisabled();

      for (const piece of [
        "Tytuł",
        "Możliwe wyniki",
        "Pytania",
        "Strona wyniku",
      ]) {
        await section.getByRole("button", { name: `Dodaj: ${piece}` }).click();
      }
    });

    await test.step("And they send it", async () => {
      await send.click();
    });

    await test.step("Then the section starts a quiz of their own", async () => {
      await expect(section.getByRole("link", { name: CREATE })).toBeVisible();
      await expectNoSideScroll(page);
    });
  });

  test("Scenario: An organisation finds how to ask for the report of the results", async ({
    page,
  }) => {
    const report = page.getByRole("region", { name: REPORT });

    await test.step("Given a visitor on the organisations' page on a phone", async () => {
      await page.setViewportSize(NARROW_WINDOW);
      await openPage(page, "/create/organisations");
    });

    await test.step("When they reach the report", async () => {
      await report.scrollIntoViewIfNeeded();
    });

    await test.step("Then a sample of it stands by the way to the foundation's contact", async () => {
      await expect(
        report.getByRole("figure", { name: "Przykładowy raport" }),
      ).toBeVisible();
      await expect(
        report.getByRole("link", { name: /^Napisz do nas/ }),
      ).toHaveAttribute("href", "https://gi.org.pl/#kontakt");
      await expectNoSideScroll(page);
    });
  });

  test("Scenario: A link to a Polish address still reaches the page", async ({
    page,
  }) => {
    await test.step("When a visitor opens a link saved before the addresses became English", async () => {
      await page.goto("/tworz/nauczyciele?utm_source=mail");
    });

    await test.step("Then the English page opens and the query is kept", async () => {
      await expect(page).toHaveURL("/create/teachers?utm_source=mail");
      await expect(getTitle(page, "Quiz na Twoją lekcję")).toBeVisible();
    });
  });
});
