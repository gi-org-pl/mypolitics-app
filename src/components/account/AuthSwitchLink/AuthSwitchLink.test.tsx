import { fireEvent, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AuthSwitchLink } from "./AuthSwitchLink";

describe("AuthSwitchLink", () => {
  describe("given a question, a label and an address", () => {
    it("shows the question and links the label", () => {
      renderWithI18n(
        <MemoryRouter>
          <AuthSwitchLink
            question="Nie masz konta?"
            label="Załóż konto"
            to="/sign-up"
          />
        </MemoryRouter>,
      );

      expect(screen.getByText("Nie masz konta?")).toBeInTheDocument();
      expect(screen.getByRole("link", { name: "Załóż konto" })).toHaveAttribute(
        "href",
        "/sign-up",
      );
    });
  });

  describe("when the link is followed", () => {
    it("tells the parent", () => {
      const onFollow = vi.fn();
      renderWithI18n(
        <MemoryRouter>
          <AuthSwitchLink
            question="Nie masz konta?"
            label="Załóż konto"
            to="/sign-up"
            onFollow={onFollow}
          />
        </MemoryRouter>,
      );

      fireEvent.click(screen.getByRole("link", { name: "Załóż konto" }));

      expect(onFollow).toHaveBeenCalledOnce();
    });
  });

  describe("given a press handler instead of an address", () => {
    it("is a button that calls it", () => {
      const onPress = vi.fn();
      renderWithI18n(
        <AuthSwitchLink
          question="To nie Ty?"
          label="Wróć do logowania"
          onPress={onPress}
        />,
      );

      fireEvent.click(
        screen.getByRole("button", { name: "Wróć do logowania" }),
      );

      expect(onPress).toHaveBeenCalledOnce();
    });
  });
});
