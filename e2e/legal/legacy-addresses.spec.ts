import { expect, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";

startWithDecidedConsent();

// On a static host the legacy addresses are answered with the app (the
// 404.html copy of the entry page on GitHub Pages, the fallback of
// `vite preview` here), and the app sends the visitor on. The permanent
// redirects of the host replace this once production can send them (#282).
const LEGACY_ADDRESSES = [
  ["/rules", "/terms", "Regulamin serwisu"],
  ["/rules/", "/terms", "Regulamin serwisu"],
  ["/rules.pdf", "/terms", "Regulamin serwisu"],
  ["/privacy.pdf", "/privacy", "Polityka prywatności"],
  ["/gdpr.pdf", "/gdpr", "Jak przetwarzamy dane?"],
] as const;

test.describe("Feature: Legacy addresses of the legal documents", () => {
  for (const [address, target, title] of LEGACY_ADDRESSES) {
    test(`Scenario: A link to ${address} opens the page that replaced it`, async ({
      page,
    }) => {
      await test.step(`Given a user follows an old link to ${address}`, async () => {
        await page.goto(address);
      });

      await test.step(`Then they are on ${target} and see the document`, async () => {
        await expect(page).toHaveURL(target);
        await expect(
          page.getByRole("heading", { level: 1, name: title }),
        ).toBeVisible();
      });
    });
  }
});
