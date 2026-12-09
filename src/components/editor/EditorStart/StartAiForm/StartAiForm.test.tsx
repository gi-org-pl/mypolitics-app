import { fireEvent, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import type { AiReplyRead } from "@/types/ai-authoring";
import { createReadySampleQuiz } from "@/utils/quiz-draft/sampleQuiz";
import { mockResizeObserver } from "@/utils/vitest/mockResizeObserver";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { StartAiForm } from "./StartAiForm";

const renderForm = (read?: AiReplyRead, text = "") => {
  const onReplyChange = vi.fn();

  renderWithI18n(
    <form>
      <StartAiForm
        reply={{ text, name: "" }}
        read={read}
        onReplyChange={onReplyChange}
      />
    </form>,
  );

  return onReplyChange;
};

const replyBox = () =>
  screen.getByRole("textbox", { name: "Wklej odpowiedź AI" });

describe("<StartAiForm />", () => {
  // The assistant choice is Athena's radio group, which measures its hidden
  // inputs inside a form with a ResizeObserver, which jsdom does not have.
  beforeEach(() => {
    mockResizeObserver();
  });

  describe("given nothing pasted yet", () => {
    it("shows the three steps in order", () => {
      renderForm();

      expect(
        screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent),
      ).toEqual([
        "Wybierz asystenta AI",
        "Skopiuj polecenie i wklej je w czacie",
        "Wklej odpowiedź AI",
      ]);
      expect(replyBox()).toHaveValue("");
      expect(screen.queryByRole("alert")).toBeNull();
      expect(
        screen.queryByRole("region", { name: /Podgląd quizu/ }),
      ).toBeNull();
    });

    it("offers the four assistants with ChatGPT chosen, and links to it", () => {
      renderForm();

      const choice = screen.getByRole("radiogroup", {
        name: "Wybierz asystenta AI",
      });

      expect(
        within(choice)
          .getAllByRole("radio")
          .map((radio) => radio.closest("label")?.textContent),
      ).toEqual(["ChatGPT", "Claude", "Gemini", "Inny"]);
      expect(
        within(choice)
          .getByRole("radio", { name: "ChatGPT" })
          .getAttribute("aria-checked"),
      ).toBe("true");
      expect(
        screen.getByRole("link", { name: "Otwórz ChatGPT w nowej karcie" }),
      ).toBeVisible();
    });
  });

  describe("when another assistant is chosen", () => {
    it("links to that one, and to none for another assistant", () => {
      renderForm();

      fireEvent.click(screen.getByText("Gemini"));

      expect(
        screen.getByRole("link", { name: "Otwórz Gemini w nowej karcie" }),
      ).toHaveAttribute("href", "https://gemini.google.com/app");

      fireEvent.click(screen.getByText("Inny"));

      expect(screen.queryByRole("link")).toBeNull();
    });
  });

  describe("when a reply is pasted", () => {
    it("reports it", () => {
      const onReplyChange = renderForm();

      fireEvent.change(replyBox(), { target: { value: "Oto quiz" } });

      expect(onReplyChange).toHaveBeenCalledWith({
        text: "Oto quiz",
        name: "",
      });
    });
  });

  describe("given a reply that cannot be read", () => {
    it("says why under the box, which it describes, and shows no preview", () => {
      renderForm({ ok: false, problems: [{ code: "no-json" }] }, "Cześć!");

      const alert = screen.getByRole("alert");

      expect(alert).toHaveTextContent(
        "W tej odpowiedzi nie ma quizu zapisanego w JSON.",
      );
      expect(replyBox()).toBeInvalid();
      expect(replyBox()).toHaveAttribute("aria-describedby", alert.id);
      expect(
        screen.queryByRole("region", { name: /Podgląd quizu/ }),
      ).toBeNull();
    });
  });

  describe("given a reply that was read", () => {
    it("previews the quiz and leaves the box valid", () => {
      renderForm(
        { ok: true, draft: createReadySampleQuiz(), skipped: 0 },
        "```json {} ```",
      );

      expect(
        screen.getByRole("region", { name: "Podgląd quizu z odpowiedzi AI" }),
      ).toHaveTextContent("Jakie miasto chcesz?");
      expect(replyBox()).toBeValid();
      expect(screen.queryByRole("alert")).toBeNull();
    });
  });
});
