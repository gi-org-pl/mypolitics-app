import { fireEvent, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { StartAiReply } from "./StartAiReply";
import type { StartAiReplyProps } from "./StartAiReply.types";

const renderReply = (props: Partial<StartAiReplyProps> = {}) => {
  const onChange = vi.fn();
  const { container } = renderWithI18n(
    <>
      <h2 id="reply-heading">Wklej odpowiedź AI</h2>
      <p id="reply-problems">W tej odpowiedzi nie ma quizu.</p>
      <StartAiReply
        reply={{ text: "", name: "" }}
        labelledBy="reply-heading"
        onChange={onChange}
        {...props}
      />
    </>,
  );

  return {
    onChange,
    fileInput: container.querySelector(
      'input[type="file"]',
    ) as HTMLInputElement,
  };
};

const box = () => screen.getByRole("textbox", { name: "Wklej odpowiedź AI" });

// jsdom's File has no text(), so the file brings its own.
const createFile = (name: string, text: string) => {
  const file = new File([text], name, { type: "text/markdown" });

  Object.defineProperty(file, "text", { value: async () => text });

  return file;
};

describe("<StartAiReply />", () => {
  describe("given nothing pasted yet", () => {
    it("offers a box named by the step, with a code block as its placeholder", () => {
      renderReply();

      expect(box()).toHaveValue("");
      expect(box()).toHaveAttribute(
        "placeholder",
        '```json\n{ "schemaVersion": 1, … }\n```',
      );
      expect(box()).toBeValid();
      expect(
        screen.getByRole("button", { name: "Wybierz plik z odpowiedzią" }),
      ).toBeVisible();
    });
  });

  describe("given a reply with problems", () => {
    it("marks the box invalid and described by them", () => {
      renderReply({
        reply: { text: "nie quiz", name: "" },
        problemsId: "reply-problems",
      });

      expect(box()).toHaveValue("nie quiz");
      expect(box()).toBeInvalid();
      expect(box()).toHaveAccessibleDescription(
        "W tej odpowiedzi nie ma quizu.",
      );
    });
  });

  describe("given a reply read from a file", () => {
    it("shows the file's name and keeps the box empty", () => {
      renderReply({ reply: { text: "{}", name: "quiz.md" } });

      expect(screen.getByText("quiz.md")).toBeVisible();
      expect(box()).toHaveValue("");
    });
  });

  describe("when a reply is pasted", () => {
    it("reports it with no file name", () => {
      const { onChange } = renderReply({
        reply: { text: "x", name: "stary.md" },
      });

      fireEvent.change(box(), { target: { value: "```json\n{}\n```" } });

      expect(onChange).toHaveBeenCalledWith({
        text: "```json\n{}\n```",
        name: "",
      });
    });
  });

  describe("when the file button is pressed", () => {
    it("opens the picker for JSON, Markdown and text files", () => {
      const { fileInput } = renderReply();
      const onClick = vi.fn();

      fileInput.addEventListener("click", onClick);
      fireEvent.click(
        screen.getByRole("button", { name: "Wybierz plik z odpowiedzią" }),
      );

      expect(onClick).toHaveBeenCalledTimes(1);
      expect(fileInput.accept).toContain(".md");
    });
  });

  describe("when a file is chosen", () => {
    it("reports its text and name", async () => {
      const { fileInput, onChange } = renderReply();

      await userEvent.setup().upload(fileInput, createFile("quiz.md", "{}"));

      await waitFor(() =>
        expect(onChange).toHaveBeenCalledWith({ text: "{}", name: "quiz.md" }),
      );
      expect(fileInput.value).toBe("");
    });

    it("says when the browser cannot read it, until a reply is pasted", async () => {
      const { fileInput, onChange } = renderReply();
      const file = new File(["x"], "zablokowany.md");

      Object.defineProperty(file, "text", {
        value: async () => {
          throw new Error("NotReadableError");
        },
      });
      await userEvent.setup().upload(fileInput, file);

      expect(await screen.findByRole("alert")).toHaveTextContent(
        "Nie udało się odczytać tego pliku. Wybierz go jeszcze raz.",
      );
      expect(onChange).not.toHaveBeenCalled();

      fireEvent.change(box(), { target: { value: "{}" } });

      expect(screen.queryByRole("alert")).toBeNull();
    });

    it("reports nothing when the choice is emptied", () => {
      const { fileInput, onChange } = renderReply();

      fireEvent.change(fileInput, { target: { files: [] } });

      expect(onChange).not.toHaveBeenCalled();
    });
  });
});
