import { expect, type Locator } from "@playwright/test";

// A dialog takes the focus and starts to listen for keys right after it is
// drawn. A key sent as soon as the dialog is visible, faster than a person
// could, still goes to the page behind it: wait for the focus first.
export const expectFocusInside = (dialog: Locator) =>
  expect(dialog.and(dialog.page().locator(":focus-within"))).toBeVisible();
