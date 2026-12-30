import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { MyQuizzesImportButton } from "./MyQuizzesImportButton";

const FILE = new File(["{}"], "quiz.json", { type: "application/json" });

const SECOND_FILE = new File(["{}"], "quiz-2.json", {
  type: "application/json",
});

const input = (container: HTMLElement) =>
  container.querySelector<HTMLInputElement>("input[type=file]");

describe("<MyQuizzesImportButton />", () => {
  describe("when pressed", () => {
    it("opens the file picker for quiz files", () => {
      const { container } = renderWithI18n(
        <MyQuizzesImportButton isImporting={false} onImport={vi.fn()} />,
      );
      const picker = input(container);
      const click = vi.spyOn(picker as HTMLInputElement, "click");

      fireEvent.click(screen.getByRole("button", { name: "Importuj z pliku" }));

      expect(click).toHaveBeenCalled();
      expect(picker).toHaveAttribute("multiple");
      expect(picker).toHaveAttribute("accept", ".json,application/json");
    });
  });

  describe("when files are picked", () => {
    it("hands all of them over and lets the same ones be picked again", () => {
      const onImport = vi.fn();
      const { container } = renderWithI18n(
        <MyQuizzesImportButton isImporting={false} onImport={onImport} />,
      );
      const picker = input(container) as HTMLInputElement;

      fireEvent.change(picker, { target: { files: [FILE, SECOND_FILE] } });

      expect(onImport).toHaveBeenCalledWith([FILE, SECOND_FILE]);
      expect(picker.value).toBe("");
    });
  });

  describe("when the picker is closed without a file", () => {
    it("hands nothing over", () => {
      const onImport = vi.fn();
      const { container } = renderWithI18n(
        <MyQuizzesImportButton isImporting={false} onImport={onImport} />,
      );

      fireEvent.change(input(container) as HTMLInputElement, {
        target: { files: [] },
      });

      expect(onImport).not.toHaveBeenCalled();
    });
  });

  describe("while files are read", () => {
    it("is busy and takes no press", () => {
      renderWithI18n(<MyQuizzesImportButton isImporting onImport={vi.fn()} />);

      const button = screen.getByRole("button", { name: "Importuj z pliku" });

      expect(button).toBeDisabled();
      expect(button).toHaveAttribute("aria-busy", "true");
    });
  });

  describe("when the browser gives no file list", () => {
    it("hands nothing over", () => {
      const onImport = vi.fn();
      const { container } = renderWithI18n(
        <MyQuizzesImportButton isImporting={false} onImport={onImport} />,
      );
      const picker = input(container) as HTMLInputElement;

      Object.defineProperty(picker, "files", { value: null });
      fireEvent.change(picker);

      expect(onImport).not.toHaveBeenCalled();
    });
  });
});
