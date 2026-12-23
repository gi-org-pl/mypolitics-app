import { expect, type Page } from "@playwright/test";

// The two widths every path of the editor is walked at: the desktop of the
// V8 boards and a phone.
export const PATH_VIEWPORTS = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "phone", width: 390, height: 844 },
] as const;

export const isPhone = (page: Page) => (page.viewportSize()?.width ?? 0) < 768;

export const titleField = (page: Page) =>
  page.getByRole("textbox", { name: "Tytuł quizu", exact: true });

export const tab = (page: Page, name: RegExp) =>
  page
    .getByRole("tablist", { name: "Części quizu" })
    .getByRole("tab", { name });

export const openTab = async (page: Page, name: RegExp) => {
  await tab(page, name).click();
  await expect(tab(page, name)).toHaveAttribute("aria-selected", "true");
};

// The settings of a result module: a part of the page on a computer, a sheet
// on a phone.
export const moduleSettings = (page: Page, type: string) =>
  page.getByRole(isPhone(page) ? "dialog" : "region", {
    name: `Ustawienia: ${type}`,
  });

// The save status, which names the draft's state: by default the state of a
// draft with something left to do; the ready state is passed in.
export const saved = (page: Page, state = "Szkic") =>
  expect(page.getByRole("status").first()).toHaveText(`${state} · zapisano`);

// The save status of a signed-in creator's draft once the account has it
// too: the account gets a draft a few seconds after the browser.
export const savedOnAccount = (page: Page, state = "Szkic") =>
  expect(page.getByRole("status").first()).toHaveText(
    `${state} · zapisano na koncie`,
    { timeout: 15_000 },
  );

// The list of what is left, named by the number it counts.
export const leftToDo = (page: Page) =>
  page.getByRole("button", { name: /^Do uzupełnienia/ });

// Starts a quiz on its own from the start page and waits for its first tab.
export const startBlankQuiz = async (page: Page, title: string) => {
  await page.getByText("Samodzielnie", { exact: true }).click();
  await page.getByRole("textbox", { name: "Tytuł quizu" }).fill(title);
  await page.getByRole("button", { name: "Utwórz szkic" }).click();
  await expect(page).toHaveURL(/\/editor\/[\da-f-]{36}(\?|$)/);
  await expect(titleField(page)).toHaveValue(title);
};

// Confirms a deletion on the slider of the confirm modal.
export const slideToDelete = async (page: Page) => {
  const slider = page.getByRole("slider", { name: "Przesuń, aby usunąć" });
  await slider.focus();
  await page.keyboard.press("End");
};

// A draft sent for review takes no edits and offers to withdraw it, at every
// width.
export const expectWaitingForReview = async (page: Page) => {
  await expect(
    page.getByRole("button", { name: "Wycofaj, aby edytować" }),
  ).toBeVisible();
  await expect(titleField(page)).toHaveAttribute("readonly", "");
};

export const sendForReview = async (page: Page) => {
  await page.getByRole("button", { name: "Wyślij do sprawdzenia" }).click();
  await page
    .getByRole("dialog", { name: "Wysłać quiz do sprawdzenia?" })
    .getByRole("button", { name: "Wyślij do sprawdzenia" })
    .click();
};
