import { act, fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminQuizSlugAdd } from "./AdminQuizSlugAdd";

const renderAdd = (
  props: Partial<Parameters<typeof AdminQuizSlugAdd>[0]> = {},
) => {
  const onAdd = vi.fn(async () => true);

  renderWithI18n(
    <AdminQuizSlugAdd slugs={[]} isSaving={false} onAdd={onAdd} {...props} />,
  );

  return {
    onAdd,
    field: screen.getByRole("textbox", { name: "Nowy adres" }),
    button: screen.getByRole("button", { name: "Dodaj adres" }),
  };
};

describe("<AdminQuizSlugAdd />", () => {
  describe("at the start", () => {
    it("is empty, with nothing to add", () => {
      const { field, button } = renderAdd();

      expect(field).toHaveValue("");
      expect(button).toBeDisabled();
    });
  });

  describe("when an address is typed and added", () => {
    it("passes it on and empties the field once it is kept", async () => {
      const { field, button, onAdd } = renderAdd();

      fireEvent.change(field, { target: { value: "jak-oszczedzac-wode" } });

      await act(async () => fireEvent.click(button));

      expect(onAdd).toHaveBeenCalledWith("jak-oszczedzac-wode");
      expect(field).toHaveValue("");
      expect(button).toBeDisabled();
    });
  });

  describe("when a slug the API refuses is typed", () => {
    it("says why under the field and does not add it", () => {
      const { field, button } = renderAdd();

      fireEvent.change(field, { target: { value: "Dwa--Myslniki" } });

      expect(field).toHaveValue("dwa--myslniki");
      expect(
        screen.getByText(
          "Użyj małych liter bez polskich znaków, cyfr i pojedynczych myślników między słowami.",
        ),
      ).toBeInTheDocument();
      expect(button).toBeDisabled();
    });
  });

  describe("given an empty field", () => {
    it("says nothing and adds nothing", () => {
      const { button } = renderAdd();

      expect(button).toBeDisabled();
      expect(screen.queryByText(/Użyj/)).toBeNull();
    });
  });

  describe("while a save runs", () => {
    it("adds nothing", () => {
      const { field, button } = renderAdd({ isSaving: true });

      fireEvent.change(field, { target: { value: "woda" } });

      expect(button).toBeDisabled();
    });
  });
});
