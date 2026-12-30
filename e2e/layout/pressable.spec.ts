import { expect, type Page, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { DRAFT_ID, draftWithItems } from "../editor/draft.fixture";
import { seedDrafts } from "../editor/seedDrafts";
import { mockResultsApi } from "../results/mockResultsApi";
import { RESULT_ID } from "../results/result.fixture";
import { openPage } from "./openPage";

startWithDecidedConsent();

const PRESSABLE = [
  "a[href]",
  "button",
  "summary",
  ...["button", "tab", "radio", "checkbox", "switch", "option", "menuitem"].map(
    (role) => `[role=${role}]`,
  ),
].join(", ");
// A handle that is dragged and not pressed shows a hand of its own.
const PRESSABLE_CURSORS = ["pointer", "grab"];
// WebKit computes `auto` for a link and draws the hand over it by itself.
const LINK_CURSORS = [...PRESSABLE_CURSORS, "auto"];

const PAGES = [
  { name: "the home page", path: "/" },
  { name: "the list of quizzes", path: "/quizzes" },
  { name: "the terms", path: "/terms" },
  { name: "the sign-in page", path: "/sign-in" },
  { name: "the educational section", path: "/edu" },
];

// Every visible control of the page that can be pressed and does not show
// it, by its name and the cursor it has.
const findPlainControls = (page: Page) =>
  page.locator(PRESSABLE).evaluateAll(
    (elements, { cursors, linkCursors }) => {
      const isPressable = (element: Element) =>
        element.checkVisibility({ visibilityProperty: true }) &&
        !element.matches(":disabled, [aria-disabled=true]") &&
        !element.closest("[inert]") &&
        getComputedStyle(element).pointerEvents !== "none";

      return elements
        .filter(isPressable)
        .map((element) => ({
          name: element.getAttribute("aria-label") ?? element.textContent,
          cursor: getComputedStyle(element).cursor,
          accepted: element.matches("a[href]") ? linkCursors : cursors,
        }))
        .filter(({ cursor, accepted }) => !accepted.includes(cursor))
        .map(({ name, cursor }) => ({ name, cursor }));
    },
    { cursors: PRESSABLE_CURSORS, linkCursors: LINK_CURSORS },
  );

const expectPressableControls = async (page: Page) => {
  await expect(page.locator(PRESSABLE).first()).toBeVisible();
  await expect.poll(() => findPlainControls(page)).toEqual([]);
};

test.describe("Feature: What can be pressed shows it", () => {
  for (const { name, path } of PAGES) {
    test(`Scenario: The controls of ${name} have the hand of a link`, async ({
      page,
    }) => {
      await test.step(`Given a user opens ${name}`, async () => {
        await openPage(page, path);
      });

      await test.step("Then every control they can press has the hand", async () => {
        await expectPressableControls(page);
      });
    });
  }

  test("Scenario: The controls of a result have the hand of a link", async ({
    page,
  }) => {
    await test.step("Given a taker opens their result", async () => {
      await mockResultsApi(page);
      await openPage(page, `/results/${RESULT_ID}`);
    });

    await test.step("Then every control they can press has the hand", async () => {
      await expectPressableControls(page);
    });
  });

  test("Scenario: The controls of the editor have the hand of a link", async ({
    page,
  }) => {
    await test.step("Given an author opens the questions of a draft", async () => {
      await seedDrafts(page, [draftWithItems]);
      await openPage(page, `/editor/${DRAFT_ID}?tab=questions`);
      await expect(
        page.getByRole("group", { name: "Pytanie 1" }),
      ).toBeVisible();
    });

    await test.step("Then every control they can press has the hand", async () => {
      await expectPressableControls(page);
    });
  });

  test("Scenario: Underlined words answer to the pointer", async ({ page }) => {
    const link = page
      .getByRole("main")
      .getByRole("link", { name: "Przejdź do pełnego dokumentu" });
    const getThickness = () =>
      link.evaluate(
        (element) => getComputedStyle(element).textDecorationThickness,
      );

    await test.step("Given a user opens the terms", async () => {
      await openPage(page, "/terms");
      await expect(link).toBeVisible();
      expect(await getThickness()).toBe("auto");
    });

    await test.step("When they point at an underlined link", async () => {
      await link.hover();
    });

    await test.step("Then its line gets thicker", async () => {
      await expect.poll(getThickness).toBe("2px");
    });
  });
});
