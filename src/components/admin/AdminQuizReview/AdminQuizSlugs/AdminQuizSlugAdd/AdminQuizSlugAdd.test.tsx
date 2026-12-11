import { act, fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminQuizSlugAdd } from "./AdminQuizSlugAdd";

const renderAdd = (
  props: Partial<Parameters<typeof AdminQuizSlugAdd>[0]> = {},
) => {
  const onAdd = vi.fn(async () => true);

  renderWithI18n(
    <AdminQuizSlugAdd
      slugs={[]}
      proposal="jak-oszczedzac-wode"
      isSaving={false}
      onAdd={onAdd}
      {...props}
    />,
  );

  return {
    onAdd,
    field: screen.getByRole("textbox", { name: "Nowy adres" }),
    button: screen.getByRole("button", { name: "Dodaj adres" }),
  };
};

describe("<AdminQuizSlugAdd />", () => {
  describe("given a proposal", () => {
    it("fills the field with it after the path of the quiz pages", () => {
      const { field, button } = renderAdd();

      expect(field).toHaveValue("jak-oszczedzac-wode");
      expect(screen.getByText("/quizzes/")).toBeInTheDocument();
      expect(button).toBeEnabled();
    });
  });

  describe("when the proposal is added", () => {
    it("passes it on and empties the field once it is kept", async () => {
      const { field, button, onAdd } = renderAdd();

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
      const { button } = renderAdd({ proposal: "" });

      expect(button).toBeDisabled();
      expect(screen.queryByText(/Użyj/)).toBeNull();
    });
  });

  describe("while a save runs", () => {
    it("adds nothing", () => {
      const { button } = renderAdd({ isSaving: true });

      expect(button).toBeDisabled();
    });
  });
});
