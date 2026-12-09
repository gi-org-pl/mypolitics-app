import { fireEvent, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { getAiInstruction } from "@/utils/quiz-draft/ai/getAiInstruction";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AI_ASSISTANTS } from "../StartAiForm.constants";
import { StartAiInstruction } from "./StartAiInstruction";

const [chatGpt] = AI_ASSISTANTS;
const other = AI_ASSISTANTS[AI_ASSISTANTS.length - 1];

const stubClipboard = (clipboard: unknown) =>
  vi.stubGlobal("navigator", { clipboard });

const getCopy = () => screen.getByRole("button", { name: "Kopiuj polecenie" });

describe("<StartAiInstruction />", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  describe("given an assistant the editor can open", () => {
    it("offers the copy, the assistant and the skill, and says nothing yet", () => {
      renderWithI18n(<StartAiInstruction assistant={chatGpt} />);

      expect(getCopy()).toBeEnabled();
      expect(
        screen.getByRole("link", { name: "Otwórz ChatGPT w nowej karcie" }),
      ).toHaveAttribute("href", "https://chatgpt.com/");
      expect(
        screen.getByRole("button", { name: "Pobierz jako skill" }),
      ).toBeEnabled();
      expect(screen.getByRole("status")).toBeEmptyDOMElement();
    });
  });

  describe("given another assistant", () => {
    it("offers no link", () => {
      renderWithI18n(<StartAiInstruction assistant={other} />);

      expect(screen.queryByRole("link")).toBeNull();
    });
  });

  describe("when the instruction is copied", () => {
    it("puts the whole instruction on the clipboard and says so", async () => {
      const writeText = vi.fn().mockResolvedValue(undefined);

      stubClipboard({ writeText });
      renderWithI18n(<StartAiInstruction assistant={chatGpt} />);

      fireEvent.click(getCopy());

      await waitFor(() =>
        expect(screen.getByRole("status")).toHaveTextContent(
          "Skopiowano. Wklej polecenie w nowym czacie.",
        ),
      );
      expect(writeText).toHaveBeenCalledExactlyOnceWith(getAiInstruction());
    });
  });

  describe("when the browser refuses the clipboard", () => {
    it("says so, in red, and points at the file", async () => {
      stubClipboard({
        writeText: vi.fn().mockRejectedValue(new Error("NotAllowedError")),
      });
      renderWithI18n(<StartAiInstruction assistant={chatGpt} />);

      fireEvent.click(getCopy());

      await waitFor(() =>
        expect(screen.getByRole("status")).toHaveTextContent(
          "Przeglądarka nie pozwoliła skopiować. Pobierz polecenie jako skill i dołącz plik w czacie.",
        ),
      );
      expect(screen.getByRole("status")).toHaveClass("text-gi-red");
    });
  });
});
