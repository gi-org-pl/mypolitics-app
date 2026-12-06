import { expect, type Locator, type Page, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { openPage } from "../layout/openPage";
import { DRAFT_ID, draftWithItems } from "./draft.fixture";
import { isPhone, openTab, PATH_VIEWPORTS, saved } from "./editorPath";
import { seedDrafts } from "./seedDrafts";

startWithDecidedConsent();

// The draft of the other scenarios with two more ideas, for a budget axis.
const draft = {
  ...draftWithItems,
  orientations: [
    ...draftWithItems.orientations,
    ...["Śmiałe inwestycje", "Ostrożny budżet"].map((name, index) => ({
      id: `00000000-0000-4000-8000-00000000e0c${index + 1}`,
      kind: "idea",
      position: draftWithItems.orientations.length + index,
      linkedOrientationIds: [],
      config: [],
      copies: [{ key: "name", lang: "pl", value: name }],
    })),
  ],
};

// The draft lives in the browser: the scenario puts it there from a page of
// the app, then opens it on its first tab.
const openBasics = async (page: Page) => {
  await openPage(page, "/editor/not-a-draft");
  await seedDrafts(page, [draft]);
  await openPage(page, `/editor/${DRAFT_ID}`);
  await expect(axes(page).getByRole("group", { name: /^Oś:/ })).toHaveCount(1);
};

const axes = (page: Page) => page.getByRole("region", { name: "Osie" });

const axis = (page: Page, name: string) =>
  axes(page).getByRole("group", { name: `Oś: ${name}` });

// The kinds of an axis are icons: the author clicks the icon, which holds the
// visually hidden radio.
const chooseKind = async (page: Page, axisName: string, kind: string) => {
  const radio = axis(page, axisName).getByRole("radio", { name: kind });
  await radio.locator("xpath=..").click();
  await expect(radio).toBeChecked();
};

// Drags with the mouse in small steps, as a hand does: the drag starts only
// after the pointer has moved a few pixels.
const dragTo = async (page: Page, source: Locator, target: Locator) => {
  // Away from the edges of the window, where the page would scroll by itself
  // under the dragged pill.
  await target.evaluate((element) =>
    element.scrollIntoView({ block: "center" }),
  );
  const from = await source.boundingBox();
  const to = await target.boundingBox();

  if (!from || !to) throw new Error("Nothing to drag or nowhere to drop");

  await page.mouse.move(from.x + from.width / 2, from.y + from.height / 2);
  await page.mouse.down();
  await page.mouse.move(
    from.x + from.width / 2 + 12,
    from.y + from.height / 2,
    {
      steps: 4,
    },
  );
  await page.mouse.move(to.x + to.width / 2, to.y + to.height / 2, {
    steps: 12,
  });
  // The pill is held over the end until the end shows where it lands.
  await expect(source).toHaveAttribute("aria-pressed", "true");
  await page.mouse.move(to.x + to.width / 2 + 2, to.y + to.height / 2, {
    steps: 2,
  });
  await page.mouse.up();
  await expect(source).not.toHaveAttribute("aria-pressed", "true");
};

// Puts an orientation on an end of a compass axis: on a computer it is
// dragged from the pool; on a phone the plus opens a list to tick.
const putOnEnd = async (
  page: Page,
  axisName: string,
  end: "Lewa strona" | "Prawa strona",
  orientation: string,
) => {
  const plus = axis(page, axisName).getByRole("button", {
    name: `Dodaj orientację: ${axisName} · ${end}`,
  });

  if (isPhone(page)) {
    await plus.click();
    const sheet = page.getByRole("region", {
      name: `Dodaj do ${axisName} · ${end}`,
    });
    await sheet
      .getByRole("searchbox", { name: "Szukaj orientacji" })
      .fill(orientation);
    await sheet.getByRole("checkbox", { name: orientation }).click();
    await sheet.getByRole("button", { name: "Gotowe (1)" }).click();
    await expect(sheet).toBeHidden();
  } else {
    await dragTo(
      page,
      page
        .getByRole("region", { name: "Orientacje" })
        .getByRole("button", { name: `Przeciągnij: ${orientation}` }),
      plus,
    );
  }
  // A phone shows the orientation on the track as its round avatar.
  await expect(
    isPhone(page)
      ? axis(page, axisName).getByRole("button", {
          name: `Zmień orientację: ${orientation}`,
        })
      : axis(page, axisName).getByText(orientation),
  ).toBeVisible();
};

for (const viewport of PATH_VIEWPORTS) {
  test.describe(`Feature: Axes and the compass (${viewport.name})`, () => {
    test.use({ viewport });

    test("Scenario: An author builds two compass axes and a compass on Wyniki", async ({
      page,
    }) => {
      test.slow();

      await test.step("Given a draft with the axis Transport open on Podstawy", async () => {
        await openBasics(page);
      });

      await test.step("When the author types a title into the outline axis at the end of the list", async () => {
        await axes(page)
          .getByRole("textbox", { name: "Tytuł nowej osi" })
          .click();
        await page.keyboard.type("Budżet");
        await page.keyboard.press("Enter");
      });

      await test.step("And makes it the horizontal axis of the compass", async () => {
        await chooseKind(page, "Budżet", "Pozioma w kompasie");
      });

      await test.step("And puts an orientation on each end", async () => {
        await putOnEnd(page, "Budżet", "Lewa strona", "Ostrożny budżet");
        await putOnEnd(page, "Budżet", "Prawa strona", "Śmiałe inwestycje");
        await saved(page);
      });

      await test.step("And makes Transport the vertical axis", async () => {
        await chooseKind(page, "Transport", "Pionowa w kompasie");
        await saved(page);
      });

      await test.step("When the author adds a compass on Wyniki", async () => {
        await openTab(page, /^Wyniki/);
        if (isPhone(page)) {
          await page.getByRole("button", { name: "Dodaj moduł" }).click();
        }
        await page.getByRole("button", { name: /^Kompas/ }).click();
      });

      await test.step("And chooses its axes", async () => {
        const settings = page.getByRole("region", {
          name: "Ustawienia: Kompas",
        });
        await settings.getByRole("button", { name: "Oś X (kompas X)" }).click();
        await page.getByRole("menuitemradio", { name: "Budżet" }).click();
        await settings.getByRole("button", { name: "Oś Y (kompas Y)" }).click();
        await page.getByRole("menuitemradio", { name: "Transport" }).click();
        await expect(
          settings.getByRole("button", { name: "Oś X (kompas X)" }),
        ).toContainText("Budżet");
      });

      await test.step("And names a quarter on the map", async () => {
        await page.getByRole("button", { name: "Nazwy na mapie" }).click();
        const names = page.getByRole("dialog", {
          name: "Nazwy na mapie kompasu",
        });
        await names
          .getByRole("textbox", { name: "Prawa góra: pełna nazwa" })
          .fill("Miasto pieszych · Śmiałe");
        await names
          .getByRole("textbox", { name: "Prawa góra: krótka nazwa" })
          .fill("Śmiałe");
        await names.getByRole("button", { name: "Zapisz" }).click();
        await expect(names).toBeHidden();
      });

      await test.step("Then the compass keeps its axes and names after a reload", async () => {
        await saved(page);
        await page.reload();
        await page
          .getByRole("button", { name: /^Ustawienia modułu: Kompas/ })
          .click();
        const settings = page.getByRole("region", {
          name: "Ustawienia: Kompas",
        });
        await expect(
          settings.getByRole("button", { name: "Oś X (kompas X)" }),
        ).toContainText("Budżet");
        await expect(
          settings.getByRole("button", { name: "Oś Y (kompas Y)" }),
        ).toContainText("Transport");
        await settings.getByRole("button", { name: "Nazwy na mapie" }).click();
        await expect(
          page.getByRole("textbox", { name: "Prawa góra: pełna nazwa" }),
        ).toHaveValue("Miasto pieszych · Śmiałe");
      });
    });
  });
}
