import { createEvent, fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuestionTextField } from "./QuestionTextField";
import type { QuestionTextFieldProps } from "./QuestionTextField.types";

const setup = (props: Partial<QuestionTextFieldProps> = {}) => {
  const handlers = { onChange: vi.fn(), onFocus: vi.fn() };

  renderWithI18n(
    <QuestionTextField
      text="Czy podatki powinny spaść?"
      isReadOnly={false}
      {...handlers}
      {...props}
    />,
  );

  return handlers;
};

describe("<QuestionTextField />", () => {
  describe("given a question with text", () => {
    it("shows it in a field named 'Treść pytania'", () => {
      setup();

      expect(
        screen.getByRole("textbox", { name: "Treść pytania" }),
      ).toHaveValue("Czy podatki powinny spaść?");
    });
  });

  describe("given a question without text", () => {
    it("shows the placeholder, which also sizes the field", () => {
      setup({ text: "" });

      const field = screen.getByRole("textbox", { name: "Treść pytania" });

      expect(field).toHaveAttribute("placeholder", "Wpisz treść pytania");
      expect(field.parentElement).toHaveAttribute(
        "data-value",
        "Wpisz treść pytania",
      );
    });
  });

  describe("when text is typed", () => {
    it("reports the new text", () => {
      const { onChange } = setup();

      fireEvent.change(screen.getByRole("textbox"), {
        target: { value: "Nowa treść" },
      });

      expect(onChange).toHaveBeenCalledWith("Nowa treść");
    });
  });

  describe("when the field is focused", () => {
    it("reports it", () => {
      const { onFocus } = setup();

      fireEvent.focus(screen.getByRole("textbox"));

      expect(onFocus).toHaveBeenCalledTimes(1);
    });
  });

  describe("when Enter is pressed", () => {
    it("is prevented: a question is one paragraph", () => {
      setup();
      const field = screen.getByRole("textbox");
      const event = createEvent.keyDown(field, { key: "Enter" });

      fireEvent(field, event);

      expect(event.defaultPrevented).toBe(true);
    });
  });

  describe("when another key is pressed", () => {
    it("is left alone", () => {
      setup();
      const field = screen.getByRole("textbox");
      const event = createEvent.keyDown(field, { key: "a" });

      fireEvent(field, event);

      expect(event.defaultPrevented).toBe(false);
    });
  });

  describe("given a read-only question", () => {
    it("cannot be edited", () => {
      setup({ isReadOnly: true });

      expect(screen.getByRole("textbox")).toHaveAttribute("readonly");
    });
  });
});
