import { expect, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { ADMIN_SURVEYS, mockAdminApi } from "./mockAdminApi";
import { mockAdminQuizApi } from "./mockAdminQuizApi";

startWithDecidedConsent();

const [WAITING] = ADMIN_SURVEYS;

test.describe("Feature: The review of a quiz", () => {
  test("Scenario: A reviewer publishes a quiz that waits for a review", async ({
    page,
  }) => {
    let moves: unknown[] = [];

    await test.step("Given an admin with the reviewer role signed in with Google and a quiz in review", async () => {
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

    await test.step("When they publish it with the usual reason", async () => {
      await page.getByRole("button", { name: "Opublikuj" }).click();

      const dialog = page.getByRole("dialog");

      await expect(
        dialog.getByRole("textbox", { name: "Uzasadnienie" }),
      ).toHaveValue("Zgodny z zasadami myPolitics.");
      await dialog.getByRole("button", { name: "Opublikuj" }).click();
    });

    await test.step("Then the API gets the move and the quiz is published", async () => {
      await expect(page.getByRole("status")).toHaveText(
        "Quiz opublikowany. Przyjmuje już odpowiedzi.",
      );
      await expect(
        page.getByText("Opublikowany", { exact: true }),
      ).toBeVisible();
      await expect(
        page.getByRole("button", { name: "Usuń z publikacji" }),
      ).toBeVisible();
      expect(moves).toEqual([
        { status: "PUBLISHED", reason: "Zgodny z zasadami myPolitics." },
      ]);
    });
  });

  test("Scenario: A reviewer rejects a quiz that waits for a review", async ({
    page,
  }) => {
    let moves: unknown[] = [];

    await test.step("Given a quiz in review open in the panel", async () => {
      await mockAdminApi(page);
      moves = await mockAdminQuizApi(page, WAITING.id);
      await page.goto(`/admin/quizzes/${WAITING.id}`);
      await expect(page.getByText("Czeka na sprawdzenie")).toBeVisible();
    });

    await test.step("When they reject it with a reason and slide to confirm", async () => {
      await page.getByRole("button", { name: "Odrzuć" }).click();

      const dialog = page.getByRole("dialog");

      await expect(dialog.getByText(/Tego nie da się cofnąć/)).toBeVisible();
      await dialog
        .getByRole("textbox", { name: "Powód dla autora" })
        .fill("Quiz ocenia prawdziwe osoby.");
      await dialog
        .getByRole("slider", { name: "Przesuń, aby odrzucić" })
        .press("End");
    });

    await test.step("Then the API gets the move and the quiz is rejected, with no move left", async () => {
      await expect(page.getByRole("status")).toHaveText(
        "Quiz odrzucony. Autor zobaczy powód.",
      );
      await expect(page.getByText("Odrzucony", { exact: true })).toBeVisible();
      await expect(page.getByRole("button", { name: "Opublikuj" })).toHaveCount(
        0,
      );
      expect(moves).toEqual([
        { status: "REJECTED", reason: "Quiz ocenia prawdziwe osoby." },
      ]);
    });
  });
});
