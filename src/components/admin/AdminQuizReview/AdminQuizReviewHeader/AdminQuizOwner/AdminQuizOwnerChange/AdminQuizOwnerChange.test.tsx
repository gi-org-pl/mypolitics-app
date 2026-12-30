import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminQuizOwnerChange } from "./AdminQuizOwnerChange";

describe("<AdminQuizOwnerChange />", () => {
  describe.each([
    ["a quiz on an account", true, "Zmień konto"],
    ["a quiz without an account", false, "Przypisz konto"],
  ])("given %s", (_, hasAccount, name) => {
    it("names what it does and asks for the choice", () => {
      const onChange = vi.fn();

      renderWithI18n(
        <AdminQuizOwnerChange hasAccount={hasAccount} onChange={onChange} />,
      );
      fireEvent.click(screen.getByRole("button", { name }));

      expect(onChange).toHaveBeenCalledOnce();
    });
  });

  describe("given a phone, where the change is a sign alone", () => {
    it("keeps the words in its tooltip", () => {
      renderWithI18n(<AdminQuizOwnerChange hasAccount onChange={vi.fn()} />);

      expect(screen.getByRole("button")).toHaveAttribute(
        "title",
        "Zmień konto",
      );
    });
  });
});
