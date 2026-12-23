import { act, fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { createAuthAccount } from "@/utils/vitest/auth/createAuthAccount";
import { createFakeAuthClient } from "@/utils/vitest/auth/createFakeAuthClient";
import { createSessionValue } from "@/utils/vitest/auth/createSessionValue";
import { renderWithSession } from "@/utils/vitest/auth/renderWithSession";

import { AccountNameRow } from "./AccountNameRow";

const renderRow = (
  updateAccount = vi.fn().mockResolvedValue({
    kind: "done",
    account: createAuthAccount({ name: "Alicja" }),
  }),
) => {
  renderWithSession(
    <AccountNameRow name="Ala Nowak" />,
    createSessionValue({ client: createFakeAuthClient({ updateAccount }) }),
  );

  return { updateAccount };
};

const openField = () => {
  fireEvent.click(screen.getByRole("button", { name: "Zmień imię" }));

  return screen.getByRole("textbox", { name: "Imię w wiadomościach" });
};

const saveWithTick = async () => {
  const tick = screen.getByRole("button", { name: "Zapisz" });

  tick.focus();
  await act(async () => {
    fireEvent.click(tick);
  });
};

describe("<AccountNameRow />", () => {
  describe("given the row", () => {
    it("shows the name and the pencil", () => {
      renderRow();

      expect(screen.getByText("Ala Nowak")).toBeVisible();
      expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
    });
  });

  describe("given the pencil is pressed", () => {
    it("opens the field with the name, focused, and the tick and the cross", () => {
      renderRow();

      const field = openField();

      expect(field).toHaveValue("Ala Nowak");
      expect(field).toHaveFocus();
      expect(screen.getByRole("button", { name: "Zapisz" })).toHaveAttribute(
        "type",
        "submit",
      );
      expect(screen.getByRole("button", { name: "Anuluj" })).toBeVisible();
      expect(
        screen.queryByRole("button", { name: "Zmień imię" }),
      ).not.toBeInTheDocument();
    });
  });

  describe("given a new name is saved with the tick", () => {
    it("sends it and closes the field", async () => {
      const { updateAccount } = renderRow();

      fireEvent.change(openField(), { target: { value: "Alicja" } });
      await act(async () => {
        fireEvent.click(screen.getByRole("button", { name: "Zapisz" }));
      });

      expect(updateAccount).toHaveBeenCalledWith({ name: "Alicja" });
      expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
    });
  });

  describe("given an empty name", () => {
    it("says so under the field and focuses it", async () => {
      renderRow();

      const field = openField();
      fireEvent.change(field, { target: { value: "" } });
      await saveWithTick();

      expect(field).toHaveAccessibleDescription("Wpisz imię.");
      expect(field).toHaveFocus();
    });
  });

  describe("given the API does not save the name", () => {
    it("says why under the field and focuses it", async () => {
      renderRow(vi.fn().mockResolvedValue({ kind: "failed" }));

      const field = openField();
      fireEvent.change(field, { target: { value: "Alicja" } });
      await saveWithTick();

      expect(field).toHaveAccessibleDescription(
        "Nie udało się zapisać imienia. Spróbuj jeszcze raz.",
      );
      expect(field).toHaveFocus();
    });
  });

  describe("given the cross or Escape", () => {
    it("closes the field and focuses the pencil", () => {
      renderRow();

      fireEvent.click(openField());
      fireEvent.click(screen.getByRole("button", { name: "Anuluj" }));

      expect(screen.getByRole("button", { name: "Zmień imię" })).toHaveFocus();

      fireEvent.keyDown(openField(), { key: "Escape" });

      expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
    });

    it("ignores other keys", () => {
      renderRow();

      fireEvent.keyDown(openField(), { key: "a" });

      expect(screen.getByRole("textbox")).toBeVisible();
    });
  });
});
