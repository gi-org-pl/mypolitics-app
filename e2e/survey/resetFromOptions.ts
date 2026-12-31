import { expect, type Page } from "@playwright/test";

const RESET_SLIDER = "Przesuń, aby zacząć od nowa";

const openOptions = async (page: Page) => {
  await page
    .getByRole("main")
    .getByRole("button", { name: "Opcje", exact: true })
    .click();

  return page
    .getByRole("dialog", { name: "Opcje quizu" })
    .getByRole("slider", { name: RESET_SLIDER });
};

// Whether the quiz can be started over now, as the slider of the reset in the
// options says. The options are closed again.
export const expectResetOff = async (page: Page, isOff: boolean) => {
  const slider = await openOptions(page);

  if (isOff) await expect(slider).toHaveAttribute("aria-disabled", "true");
  else await expect(slider).not.toHaveAttribute("aria-disabled", "true");

  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
};

// Starts the quiz over from the options: the slider of the reset taken to its
// end with the keyboard. Nothing is asked after it.
export const startOverFromOptions = async (page: Page) => {
  await (await openOptions(page)).press("End");
  await expect(page.getByRole("dialog")).toHaveCount(0);
};
