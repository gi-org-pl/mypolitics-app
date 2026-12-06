import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { AdminAccount, OwnerSearchState } from "@/types/admin";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminOwnerResults } from "./AdminOwnerResults";

// Fictional accounts.
const ACCOUNTS: AdminAccount[] = ["Jan Kowalski", "Anna Kowalczyk"].map(
  (name, index) => ({
    id: `acc-${index}`,
    email: `konto${index}@example.com`,
    name,
    roles: ["CREATOR"],
    status: "ACTIVE",
    emailVerified: true,
    mfaEnabled: false,
    createdAt: "2026-10-12",
  }),
);

const setup = (results: OwnerSearchState, selectedId?: string) => {
  const onSelect = vi.fn();
  const view = renderWithI18n(
    <AdminOwnerResults
      results={results}
      selectedId={selectedId}
      onSelect={onSelect}
    />,
  );

  return { ...view, onSelect };
};

describe("<AdminOwnerResults />", () => {
  describe("given nothing typed", () => {
    it("shows nothing", () => {
      const { container } = setup({ kind: "idle" });

      expect(container.textContent).toBe("");
    });
  });

  describe.each<[OwnerSearchState, string]>([
    [{ kind: "loading" }, "Szukamy…"],
    [{ kind: "failed" }, "Nie udało się wyszukać. Spróbuj jeszcze raz."],
    [{ kind: "listed", accounts: [] }, "Nikogo nie znaleźliśmy"],
  ])("given %o", (results, text) => {
    it(`says "${text}"`, () => {
      setup(results);

      expect(screen.getByText(text)).toBeTruthy();
    });
  });

  describe("given accounts, one chosen", () => {
    it("lists them, presses the chosen one and passes on another choice", () => {
      const { onSelect } = setup(
        { kind: "listed", accounts: ACCOUNTS },
        "acc-0",
      );

      expect(
        screen.getByRole("list", { name: "Znalezione konta" }).children,
      ).toHaveLength(2);
      expect(
        screen
          .getByRole("button", { name: /Jan Kowalski/ })
          .getAttribute("aria-pressed"),
      ).toBe("true");

      fireEvent.click(screen.getByRole("button", { name: /Anna Kowalczyk/ }));

      expect(onSelect).toHaveBeenCalledWith("acc-1");
    });
  });
});
