import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { StartCreate } from "./StartCreate";
import type { StartCreateProps } from "./StartCreate.types";

const renderCreate = (props: Partial<StartCreateProps> = {}) => {
  const onSubmit = vi.fn((event: React.FormEvent) => event.preventDefault());

  renderWithI18n(
    <form onSubmit={onSubmit}>
      <StartCreate
        isDisabled={false}
        isCreating={false}
        isFailed={false}
        {...props}
      />
    </form>,
  );

  return onSubmit;
};

describe("<StartCreate />", () => {
  describe("given a filled-in way", () => {
    it("has an enabled 'Utwórz szkic' button that submits the form", () => {
      const onSubmit = renderCreate();
      const button = screen.getByRole("button", { name: "Utwórz szkic" });

      expect(button).toBeEnabled();

      fireEvent.click(button);

      expect(onSubmit).toHaveBeenCalledTimes(1);
      expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    });
  });

  describe("given a way that is not filled in yet", () => {
    it("disables the button, so the form is not submitted", () => {
      const onSubmit = renderCreate({ isDisabled: true });
      const button = screen.getByRole("button", { name: "Utwórz szkic" });

      expect(button).toBeDisabled();

      fireEvent.click(button);

      expect(onSubmit).not.toHaveBeenCalled();
    });
  });

  describe("given a draft being created", () => {
    it("keeps the button from being pressed again", () => {
      const onSubmit = renderCreate({ isCreating: true, isDisabled: true });

      fireEvent.click(screen.getByRole("button", { name: /Utwórz szkic/ }));

      expect(onSubmit).not.toHaveBeenCalled();
    });
  });

  describe("given a store that refused the draft", () => {
    it("says so in an alert under the button", () => {
      renderCreate({ isFailed: true });

      expect(screen.getByRole("alert")).toHaveTextContent(
        "Nie udało się zapisać szkicu w tej przeglądarce. Spróbuj jeszcze raz.",
      );
    });
  });
});
