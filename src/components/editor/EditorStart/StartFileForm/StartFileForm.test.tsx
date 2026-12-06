import { fireEvent, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { StartFileForm } from "./StartFileForm";
import type { StartFileFormProps } from "./StartFileForm.types";

const renderForm = (props: Partial<StartFileFormProps> = {}) => {
  const onChange = vi.fn();
  const { container } = renderWithI18n(
    <StartFileForm text="" fileName="" onChange={onChange} {...props} />,
  );

  return {
    onChange,
    fileInput: container.querySelector(
      'input[type="file"]',
    ) as HTMLInputElement,
  };
};

const pasteField = () =>
  screen.getByRole("textbox", { name: "albo wklej treść pliku" });

// jsdom's File has no text(), so the file brings its own.
const createFile = (name: string, text: string) => {
  const file = new File([text], name, { type: "application/json" });

  Object.defineProperty(file, "text", { value: async () => text });

  return file;
};

describe("<StartFileForm />", () => {
  describe("given nothing chosen yet", () => {
    it("offers 'Wybierz plik' and an empty field to paste into", () => {
      const { fileInput } = renderForm();

      expect(
        screen.getByRole("button", { name: "Wybierz plik" }),
      ).toBeInTheDocument();
      expect(fileInput).toHaveAttribute("accept", ".json,application/json");
      expect(pasteField()).toHaveValue("");
      expect(pasteField()).toHaveAttribute(
        "placeholder",
        '{ "schemaVersion": 1, … }',
      );
      expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    });
  });

  describe("given pasted text", () => {
    it("shows it in the field", () => {
      renderForm({ text: '{ "a": 1 }' });

      expect(pasteField()).toHaveValue('{ "a": 1 }');
    });
  });

  describe("given a chosen file", () => {
    it("shows its name and keeps its text out of the field", () => {
      renderForm({ text: "{}", fileName: "szkic.json" });

      expect(screen.getByText("szkic.json")).toBeInTheDocument();
      expect(pasteField()).toHaveValue("");
    });
  });

  describe("when 'Wybierz plik' is pressed", () => {
    it("opens the file picker", () => {
      const { fileInput } = renderForm();
      const onClick = vi.fn();

      fileInput.addEventListener("click", onClick);
      fireEvent.click(screen.getByRole("button", { name: "Wybierz plik" }));

      expect(onClick).toHaveBeenCalledTimes(1);
    });
  });

  describe("when a file is chosen", () => {
    it("reports its text and name", async () => {
      const { fileInput, onChange } = renderForm();

      await userEvent
        .setup()
        .upload(fileInput, createFile("szkic.json", '{"a":1}'));

      await waitFor(() =>
        expect(onChange).toHaveBeenCalledWith({
          text: '{"a":1}',
          name: "szkic.json",
        }),
      );
    });

    it("says when the browser cannot read it, until text is pasted", async () => {
      const { fileInput, onChange } = renderForm({ error: "not-json" });
      const file = new File(["x"], "zablokowany.json");

      Object.defineProperty(file, "text", {
        value: async () => {
          throw new Error("NotReadableError");
        },
      });
      await userEvent.setup().upload(fileInput, file);

      expect(
        await screen.findByText(
          "Nie udało się odczytać tego pliku. Wybierz go jeszcze raz.",
        ),
      ).toBeVisible();
      expect(screen.getAllByRole("alert")).toHaveLength(1);
      expect(onChange).not.toHaveBeenCalled();
      expect(fileInput.value).toBe("");

      fireEvent.change(pasteField(), { target: { value: "{}" } });

      expect(
        screen.queryByText(
          "Nie udało się odczytać tego pliku. Wybierz go jeszcze raz.",
        ),
      ).toBeNull();
    });

    it("reports nothing when the choice is emptied", () => {
      const { fileInput, onChange } = renderForm();

      fireEvent.change(fileInput, { target: { files: [] } });

      expect(onChange).not.toHaveBeenCalled();
    });
  });

  describe("when text is pasted", () => {
    it("reports it with no file name", () => {
      const { onChange } = renderForm({ text: "x", fileName: "stary.json" });

      fireEvent.change(pasteField(), { target: { value: "{}" } });

      expect(onChange).toHaveBeenCalledWith({ text: "{}", name: "" });
    });
  });

  describe.each([
    [
      "not-json",
      "To nie jest plik szkicu - wybierz plik .json zapisany w edytorze.",
    ],
    ["not-a-draft", "To nie jest szkic quizu albo plik jest uszkodzony."],
    [
      "newer-version",
      "Ten szkic zapisała nowsza wersja aplikacji. Odśwież stronę i spróbuj jeszcze raz.",
    ],
  ] as const)("given the error %s", (error, message) => {
    it("says why in an alert that describes the field", () => {
      renderForm({
        text: "x",
        error: error === "newer-version" ? "newer-version" : error,
      });

      expect(screen.getByRole("alert")).toHaveTextContent(message);
      expect(pasteField()).toBeInvalid();
      expect(pasteField()).toHaveAccessibleDescription(message);
    });
  });

  describe("given no error", () => {
    it("leaves the field valid and undescribed", () => {
      renderForm({ text: "{}" });

      expect(pasteField()).toBeValid();
      expect(pasteField()).not.toHaveAttribute("aria-describedby");
    });
  });
});
