import { expect, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { ADMIN_SURVEYS, mockAdminApi } from "./mockAdminApi";
import { mockAdminQuizApi } from "./mockAdminQuizApi";

startWithDecidedConsent();

const [WAITING] = ADMIN_SURVEYS;

test.describe("Feature: The review of a quiz", () => {
  test("Scenario: An admin approves a quiz that waits for a review", async ({
    page,
  }) => {
    let moves: unknown[] = [];

    await test.step("Given an admin signed in with Google and a quiz in review", async () => {
      await mockAdminApi(page);
      moves = await mockAdminQuizApi(page, WAITING.id);
    });

    await test.step("When they open the quiz from the list", async () => {
      await page.goto("/admin/quizzes");
      await page.getByRole("link", { name: new RegExp(WAITING.title) }).click();
    });

    await test.step("Then they read it before deciding", async () => {
      await expect(page).toHaveURL(new RegExp(`/admin/quizzes/${WAITING.id}$`));
      await expect(
        page.getByRole("heading", { level: 2, name: WAITING.title }),
      ).toBeVisible();
      await expect(page.getByText("Czeka na sprawdzenie")).toBeVisible();
      await expect(
        page.getByText(
          "Miasto powinno zbierać deszczówkę z dachów budynków publicznych.",
        ),
      ).toBeVisible();
    });

    await test.step("When they approve it with the usual reason", async () => {
      await page.getByRole("button", { name: "Zatwierdź" }).click();

      const dialog = page.getByRole("dialog");

      await expect(
        dialog.getByRole("textbox", { name: "Uzasadnienie" }),
      ).toHaveValue("Zgodny z zasadami myPolitics.");
      await dialog.getByRole("button", { name: "Zatwierdź" }).click();
    });

    await test.step("Then the API gets the move and the quiz is published", async () => {
      await expect(page.getByRole("status")).toHaveText(
        "Quiz zatwierdzony. Przyjmuje już odpowiedzi.",
      );
      await expect(page.getByText("Opublikowany")).toBeVisible();
      await expect(
        page.getByRole("button", { name: "Wycofaj z publikacji" }),
      ).toBeVisible();
      expect(moves).toEqual([
        { status: "APPROVED", reason: "Zgodny z zasadami myPolitics." },
      ]);
    });
  });
});
