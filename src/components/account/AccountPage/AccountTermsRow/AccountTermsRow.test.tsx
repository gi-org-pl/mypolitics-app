import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { renderWithSession } from "@/utils/vitest/auth/renderWithSession";

import { AccountTermsRow } from "./AccountTermsRow";

const renderRow = (acceptedAt?: string) =>
  renderWithSession(
    <MemoryRouter>
      <AccountTermsRow acceptedAt={acceptedAt} />
    </MemoryRouter>,
  );

describe("<AccountTermsRow />", () => {
  describe("given the date the terms were accepted", () => {
    it("says they were accepted then", () => {
      renderRow("2026-10-01");

      expect(screen.getByText("Zaakceptowany 1.10.2026")).toBeVisible();
    });
  });

  describe("given no date, or one that cannot be read", () => {
    it.each([undefined, "soon"])(
      "says only that they were accepted (%j)",
      (date) => {
        renderRow(date);

        expect(screen.getByText("Zaakceptowany")).toBeVisible();
      },
    );
  });

  it("leads to the terms", () => {
    renderRow();

    expect(
      screen.getByRole("link", { name: "Otwórz Regulamin" }),
    ).toHaveAttribute("href", "/terms");
  });
});
