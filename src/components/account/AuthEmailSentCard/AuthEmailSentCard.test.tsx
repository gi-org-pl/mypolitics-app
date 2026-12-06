import { fireEvent, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AuthEmailSentCard } from "./AuthEmailSentCard";
import type { AuthEmailSentCardProps } from "./AuthEmailSentCard.types";

const renderCard = (props: Partial<AuthEmailSentCardProps> = {}) => {
  const onResend = vi.fn();
  renderWithI18n(
    <MemoryRouter>
      <AuthEmailSentCard
        description="Wysłaliśmy link na ala@example.com."
        resendLabel="Wyślij link ponownie"
        isResending={false}
        signInHref="/sign-in"
        onResend={onResend}
        {...props}
      />
    </MemoryRouter>,
  );

  return onResend;
};

describe("AuthEmailSentCard", () => {
  describe("given the card", () => {
    it("says where the link went and leads back to the sign-in", () => {
      renderCard();

      expect(
        screen.getByRole("heading", { name: "Sprawdź e-mail" }),
      ).toBeInTheDocument();
      expect(
        screen.getByText("Wysłaliśmy link na ala@example.com."),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("link", { name: "Wróć do logowania" }),
      ).toHaveAttribute("href", "/sign-in");
      expect(screen.queryByRole("alert")).toBeNull();
    });
  });

  describe("when the link is asked for again", () => {
    it("tells the parent", () => {
      const onResend = renderCard();

      fireEvent.click(
        screen.getByRole("button", { name: "Wyślij link ponownie" }),
      );

      expect(onResend).toHaveBeenCalledOnce();
    });
  });

  describe("given a notice", () => {
    it("shows it above the buttons", () => {
      renderCard({ notice: { title: "Wysłaliśmy nowy link", tone: "done" } });

      expect(screen.getByRole("alert")).toHaveTextContent(
        "Wysłaliśmy nowy link",
      );
    });
  });

  describe("given something to stand under the buttons", () => {
    it("draws it", () => {
      renderCard({ children: <p>Google</p> });

      expect(screen.getByText("Google")).toBeInTheDocument();
    });
  });
});
