import { act, fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import flagPl from "@/assets/icons/flag-pl.svg";
import { createFakeAuthClient } from "@/utils/vitest/auth/createFakeAuthClient";
import { createSessionValue } from "@/utils/vitest/auth/createSessionValue";
import { renderWithSession } from "@/utils/vitest/auth/renderWithSession";

import { AccountLanguageRow } from "./AccountLanguageRow";

const renderRow = (
  updateAccount = vi.fn().mockResolvedValue({ kind: "failed" }),
) => {
  const { container } = renderWithSession(
    <AccountLanguageRow language="pl" />,
    createSessionValue({ client: createFakeAuthClient({ updateAccount }) }),
  );

  return { container, updateAccount };
};

describe("<AccountLanguageRow />", () => {
  describe("given the language of the account", () => {
    it("shows the choice named by the row, on that language, with its flag", () => {
      const { container } = renderRow();

      const choice = screen.getByRole("radiogroup", {
        name: "Język wiadomości",
      });
      expect(choice).toBeVisible();
      expect(screen.getByRole("radio", { name: "polski" })).toBeChecked();
      expect(
        screen.getByRole("radio", { name: "angielski" }),
      ).not.toBeChecked();
      expect(container.querySelector("img")).toHaveAttribute("src", flagPl);
    });
  });

  describe("given another language is being saved", () => {
    it("takes no other, and the chosen one can keep the focus", () => {
      const { updateAccount } = renderRow(
        vi.fn(() => new Promise<never>(() => undefined)),
      );

      fireEvent.click(screen.getByRole("radio", { name: "angielski" }));
      fireEvent.click(screen.getByRole("radio", { name: "polski" }));

      expect(updateAccount).toHaveBeenCalledOnce();
      expect(screen.getByRole("radio", { name: "angielski" })).toBeChecked();
      expect(screen.getByRole("radio", { name: "angielski" })).toBeEnabled();
    });
  });

  describe("given another language is chosen and not saved", () => {
    it("saves it, then goes back and says why", async () => {
      const { updateAccount } = renderRow();

      await act(async () => {
        fireEvent.click(screen.getByRole("radio", { name: "angielski" }));
      });

      expect(updateAccount).toHaveBeenCalledWith({ language: "en" });
      expect(screen.getByRole("alert")).toHaveTextContent(
        "Nie udało się zmienić języka. Spróbuj jeszcze raz.",
      );
      expect(screen.getByRole("radio", { name: "polski" })).toBeChecked();
    });
  });
});
