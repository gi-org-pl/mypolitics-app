import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { MyQuizzesSendBar } from "./MyQuizzesSendBar";
import type { MyQuizzesSendBarProps } from "./MyQuizzesSendBar.types";

const render = (props: Partial<MyQuizzesSendBarProps> = {}) => {
  const callbacks = {
    onToggleAll: vi.fn(),
    onCancel: vi.fn(),
    onSend: vi.fn(),
    onDismissStop: vi.fn(),
  };

  renderWithI18n(
    <MyQuizzesSendBar
      chosenCount={3}
      isAllChosen={false}
      isDisabled={false}
      {...callbacks}
      {...props}
    />,
  );

  return callbacks;
};

describe("<MyQuizzesSendBar />", () => {
  describe("given chosen quizzes", () => {
    it("sends that many, ticks all of them and goes back", () => {
      const callbacks = render();

      fireEvent.click(screen.getByRole("checkbox", { name: "Wszystkie" }));
      fireEvent.click(screen.getByRole("button", { name: "Wyślij 3" }));
      fireEvent.click(screen.getByRole("button", { name: "Anuluj" }));

      expect(callbacks.onToggleAll).toHaveBeenCalledTimes(1);
      expect(callbacks.onSend).toHaveBeenCalledTimes(1);
      expect(callbacks.onCancel).toHaveBeenCalledTimes(1);
    });
  });

  describe("given nothing chosen", () => {
    it("has nothing to send", () => {
      render({ chosenCount: 0 });

      expect(screen.getByRole("button", { name: "Wyślij" })).toBeDisabled();
    });
  });

  describe("while a task runs on a quiz", () => {
    it("waits with the send", () => {
      render({ isDisabled: true });

      expect(screen.getByRole("button", { name: "Wyślij 3" })).toBeDisabled();
    });
  });

  describe("given nothing to tick together", () => {
    it("has no checkbox", () => {
      render({ isAllChosen: undefined });

      expect(screen.queryByRole("checkbox")).toBeNull();
    });
  });

  describe("while the quizzes are sent", () => {
    it("shows how far it is and offers nothing else", () => {
      render({ progress: { quizKey: "device-d1", position: 2, total: 3 } });

      expect(screen.getByText("Wysyłanie: 2 z 3")).toBeVisible();
      expect(screen.queryByRole("button")).toBeNull();
    });
  });

  describe.each([
    ["unreachable", "Sprawdź połączenie z internetem i spróbuj ponownie."],
    ["signed-out", "Sesja wygasła. Zaloguj się ponownie."],
  ] as const)("given a batch that stopped (%s)", (stop, message) => {
    it("says why until it is put away", () => {
      const callbacks = render({ stop });

      expect(screen.getByRole("alert")).toHaveTextContent(message);
      fireEvent.click(screen.getByRole("button", { name: "Zamknij" }));

      expect(callbacks.onDismissStop).toHaveBeenCalledTimes(1);
    });
  });
});
