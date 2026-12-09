import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminAccessDenied } from "./AdminAccessDenied";

describe("<AdminAccessDenied />", () => {
  it("says the panel is for admins and leads home", () => {
    renderWithI18n(
      <MemoryRouter>
        <AdminAccessDenied />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("heading", { level: 1, name: "Brak dostępu" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "Ta część jest dla administratorów i recenzentów myPolitics.",
      ),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Strona główna" })).toHaveAttribute(
      "href",
      "/",
    );
  });
});
