import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { FriendName } from "./FriendName";

const renderName = () => {
  const onRename = vi.fn();

  renderWithI18n(<FriendName name="Znajomy A" onRename={onRename} />);

  return { onRename };
};

const getControl = () =>
  screen.getByRole("button", { name: "Zmień nazwę: Znajomy A" });
const getField = () =>
  screen.getByRole("textbox", { name: "Nazwa: Znajomy A" });

describe("<FriendName />", () => {
  describe("given a name", () => {
    it("shows it with the control that renames the friend", () => {
      renderName();

      expect(screen.getByText("Znajomy A")).toBeVisible();
      expect(getControl()).toBeVisible();
      expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
    });
  });

  describe("when the control is chosen", () => {
    it("turns the name into a field with the focus on it", () => {
      renderName();

      fireEvent.click(getControl());

      expect(getField()).toHaveValue("Znajomy A");
      expect(getField()).toHaveFocus();
      expect(
        screen.getByRole("button", { name: "Zapisz nazwę" }),
      ).toBeVisible();
    });
  });

  describe("when a new name is confirmed with Enter", () => {
    it("hands it over, and the focus goes back to the control", () => {
      const { onRename } = renderName();

      fireEvent.click(getControl());
      fireEvent.change(getField(), { target: { value: "Ola" } });
      fireEvent.submit(getField());

      expect(onRename).toHaveBeenCalledWith("Ola");
      expect(getControl()).toHaveFocus();
    });
  });

  describe("when the confirm control is chosen", () => {
    it("hands the name over", () => {
      const { onRename } = renderName();

      fireEvent.click(getControl());
      fireEvent.change(getField(), { target: { value: "" } });
      fireEvent.click(screen.getByRole("button", { name: "Zapisz nazwę" }));

      expect(onRename).toHaveBeenCalledWith("");
    });
  });

  describe("when Escape is pressed", () => {
    it("keeps the name, and the focus goes back to the control", () => {
      const { onRename } = renderName();

      fireEvent.click(getControl());
      fireEvent.change(getField(), { target: { value: "Ola" } });
      fireEvent.keyDown(getField(), { key: "Escape" });

      expect(onRename).not.toHaveBeenCalled();
      expect(screen.getByText("Znajomy A")).toBeVisible();
      expect(getControl()).toHaveFocus();
    });
  });

  describe("given a long name", () => {
    it("takes no more than 40 characters", () => {
      renderName();

      fireEvent.click(getControl());

      expect(getField()).toHaveAttribute("maxLength", "40");
    });
  });
});
