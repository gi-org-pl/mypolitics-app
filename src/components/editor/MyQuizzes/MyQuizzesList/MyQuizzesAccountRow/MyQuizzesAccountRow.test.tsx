import { fireEvent, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { MyQuizzesAccountRow } from "./MyQuizzesAccountRow";

describe("<MyQuizzesAccountRow />", () => {
  describe("given a signed-out author", () => {
    it("leads to sign-in and back to the list", () => {
      renderWithI18n(
        <MemoryRouter>
          <MyQuizzesAccountRow state="signed-out" onRetry={vi.fn()} />
        </MemoryRouter>,
      );

      expect(screen.getByText("Quizy z konta")).toBeVisible();
      expect(screen.getByRole("link", { name: "Zaloguj się" })).toHaveAttribute(
        "href",
        "/sign-in?next=%2Feditor",
      );
    });
  });

  describe("given an account that did not answer", () => {
    it("says so and asks again on 'Ponów'", () => {
      const onRetry = vi.fn();

      renderWithI18n(<MyQuizzesAccountRow state="failed" onRetry={onRetry} />);

      expect(screen.getByRole("alert")).toHaveTextContent(
        "Nie udało się wczytać quizów z konta",
      );
      fireEvent.click(screen.getByRole("button", { name: "Ponów" }));
      expect(onRetry).toHaveBeenCalled();
    });
  });
});
