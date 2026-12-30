import { fireEvent, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { BuildFooter } from "./BuildFooter";
import type { BuildFooterProps } from "./BuildFooter.types";

const renderFooter = (props: Partial<BuildFooterProps> = {}) => {
  const onSend = vi.fn();
  const onStart = vi.fn((event: { preventDefault: () => void }) =>
    event.preventDefault(),
  );

  renderWithI18n(
    <MemoryRouter>
      <BuildFooter
        missing={0}
        isSent={false}
        onSend={onSend}
        onStart={onStart}
        {...props}
      />
    </MemoryRouter>,
  );

  return { onSend, onStart };
};

const getSend = () =>
  screen.getByRole("button", { name: "Wyślij do sprawdzenia" });

describe("<BuildFooter />", () => {
  describe("given a quiz with pieces missing", () => {
    it("says how many and cannot be sent", () => {
      renderFooter({ missing: 3 });

      expect(getSend()).toBeDisabled();
      expect(getSend()).toHaveAccessibleDescription(
        "Uzupełnij 3 rzeczy, aby wysłać",
      );
    });
  });

  describe("given a whole quiz", () => {
    it("sends it when pressed", () => {
      const { onSend } = renderFooter();
      fireEvent.click(getSend());

      expect(onSend).toHaveBeenCalledTimes(1);
    });
  });

  describe("given a quiz that was sent", () => {
    it("says what comes next and starts the visitor's own", () => {
      const { onStart } = renderFooter({ isSent: true });
      fireEvent.click(screen.getByRole("link", { name: "Stwórz quiz" }));

      expect(
        screen.getByText("Zwykle do 3 dni. Potem wysyłasz link."),
      ).toBeInTheDocument();
      expect(onStart).toHaveBeenCalledTimes(1);
    });
  });
});
