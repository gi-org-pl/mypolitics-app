import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AuthDoneCard } from "./AuthDoneCard";

describe("AuthDoneCard", () => {
  describe("given what happened and the way on", () => {
    it("says it under the page's heading and links the way on", () => {
      renderWithI18n(
        <MemoryRouter>
          <AuthDoneCard
            heading="Hasło zmienione"
            description="Zaloguj się nowym hasłem."
            actionLabel="Zaloguj się"
            to="/sign-in"
          />
        </MemoryRouter>,
      );

      expect(
        screen.getByRole("heading", { level: 1, name: "Hasło zmienione" }),
      ).toBeInTheDocument();
      expect(screen.getByText("Zaloguj się nowym hasłem.")).toBeInTheDocument();
      expect(screen.getByRole("link", { name: "Zaloguj się" })).toHaveAttribute(
        "href",
        "/sign-in",
      );
    });
  });
});
