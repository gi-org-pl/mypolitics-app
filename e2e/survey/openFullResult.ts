import { expect, type Page } from "@playwright/test";

import { expectResetOff } from "./resetFromOptions";

// Longer than the stay of the loader before the short card, 6 seconds.
const LOADER_TIMEOUT_MS = 20_000;

// The end of a quiz, once the loader has gone: the short card of the result
// under its pill, with no bar and with back and reset off.
export const expectShortResults = async (page: Page) => {
  const main = page.getByRole("main");

  await expect(main.getByTestId("short-results-card")).toBeVisible({
    timeout: LOADER_TIMEOUT_MS,
  });
  await expect(main.getByText("Skrócone wyniki").first()).toBeVisible();
  await expect(
    page.getByRole("progressbar", { name: "Postęp quizu" }),
  ).toHaveCount(0);

  await expect(
    main.getByRole("button", { name: "Poprzednie pytanie", exact: true }),
  ).toBeDisabled();
  await expectResetOff(page, true);
};

// The step from the loader to the full result: the short card comes between.
export const openFullResult = async (page: Page) => {
  await expectShortResults(page);
  await page
    .getByRole("main")
    .getByRole("button", { name: "Zobacz pełne wyniki", exact: true })
    .click();
};
