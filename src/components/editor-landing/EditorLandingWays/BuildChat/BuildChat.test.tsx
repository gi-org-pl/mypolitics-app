import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { BuildChat } from "./BuildChat";

const QUESTIONS = ["Raz?", "Dwa?", "Trzy?", "Cztery?", "Pięć?"];

const renderChat = (isShown: boolean) => {
  const onPaste = vi.fn();
  const { container } = renderWithI18n(
    <BuildChat
      title="Kim jesteś?"
      questions={QUESTIONS}
      resultCount={4}
      isShown={isShown}
      onPaste={onPaste}
    />,
  );

  return { container, onPaste };
};

describe("<BuildChat />", () => {
  describe("given the chat with an assistant", () => {
    it("counts what the reply has and shows its first questions", () => {
      renderChat(true);

      expect(screen.getByText("5 pytań, 4 wyniki")).toBeInTheDocument();
      expect(
        screen.getAllByRole("listitem").map((item) => item.textContent),
      ).toEqual(QUESTIONS.slice(0, 4));
    });

    it("pastes the reply when its button is pressed", () => {
      const { onPaste } = renderChat(true);
      fireEvent.click(
        screen.getByRole("button", { name: "Wklej odpowiedź AI" }),
      );

      expect(onPaste).toHaveBeenCalledTimes(1);
    });
  });

  describe("given a reply that was pasted", () => {
    it("is out of reach", () => {
      expect(renderChat(false).container.firstElementChild).toHaveAttribute(
        "inert",
      );
    });
  });
});
