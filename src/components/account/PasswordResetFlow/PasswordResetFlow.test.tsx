import { fireEvent, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";

import type { AccountClient } from "@/types/auth";
import { goToUrl } from "@/utils/url/goToUrl";
import { createFakeAuthClient } from "@/utils/vitest/auth/createFakeAuthClient";
import { createSessionValue } from "@/utils/vitest/auth/createSessionValue";
import { renderWithSession } from "@/utils/vitest/auth/renderWithSession";

import { PasswordResetFlow } from "./PasswordResetFlow";

vi.mock("@/utils/url/goToUrl", () => ({ goToUrl: vi.fn() }));

const MALFORMED = "To nie wygląda na adres e-mail.";

const renderFlow = (
  token: string | undefined,
  client: Partial<AccountClient> = {},
) =>
  renderWithSession(
    <MemoryRouter>
      <PasswordResetFlow token={token} />
    </MemoryRouter>,
    createSessionValue({ client: createFakeAuthClient(client) }),
  );

describe("PasswordResetFlow", () => {
  describe("given an address the API refused", () => {
    it("says so under the field, each time, and shows no other message", async () => {
      const requestPasswordReset = vi
        .fn()
        .mockResolvedValue({ kind: "invalid-email" });
      renderFlow(undefined, { requestPasswordReset });

      for (const email of ["ala@wp.p", "ola@wp.p"]) {
        const field = screen.getByLabelText("E-mail");

        fireEvent.change(field, { target: { value: email } });
        expect(screen.queryByText(MALFORMED)).toBeNull();
        fireEvent.click(screen.getByRole("button", { name: "Wyślij link" }));

        expect(await screen.findByText(MALFORMED)).toBeInTheDocument();
        expect(field).toHaveFocus();
        expect(field).toHaveValue(email);
      }
      expect(requestPasswordReset).toHaveBeenCalledTimes(2);
      expect(screen.queryByText("Coś poszło nie tak")).toBeNull();
    });
  });

  describe("given no token", () => {
    it("asks for the address, with the way back and Google", () => {
      renderFlow(undefined);

      expect(
        screen.getByRole("heading", { level: 1, name: "Nie pamiętasz hasła?" }),
      ).toBeInTheDocument();
      expect(screen.getByText("Pomożemy!")).toBeInTheDocument();
      expect(
        screen.getByRole("link", { name: "Wróć do logowania" }),
      ).toHaveAttribute("href", "/sign-in");
      expect(
        screen.getByRole("button", { name: "Kontynuuj z Google" }),
      ).toBeInTheDocument();
    });

    it("says only that a message went out", async () => {
      renderFlow(undefined, {
        requestPasswordReset: vi.fn().mockResolvedValue({ kind: "accepted" }),
      });

      fireEvent.change(screen.getByLabelText("E-mail"), {
        target: { value: "ala@example.com" },
      });
      fireEvent.click(screen.getByRole("button", { name: "Wyślij link" }));

      expect(
        await screen.findByRole("heading", { name: "Sprawdź e-mail" }),
      ).toBeInTheDocument();
      expect(
        screen.getByText("Wysłaliśmy wiadomość z linkiem na ala@example.com"),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("button", { name: "Wyślij ponownie" }),
      ).toBeInTheDocument();
    });

    it("leaves for Google from the card", () => {
      renderFlow(undefined);

      fireEvent.click(
        screen.getByRole("button", { name: "Kontynuuj z Google" }),
      );

      expect(goToUrl).toHaveBeenCalled();
    });
  });

  describe("given a token", () => {
    it("sets the new password and leads to the sign-in", async () => {
      renderFlow("t-1", {
        confirmPasswordReset: vi.fn().mockResolvedValue({ kind: "done" }),
      });

      expect(
        screen.getByRole("heading", { level: 1, name: "Ustaw nowe hasło" }),
      ).toBeInTheDocument();

      fireEvent.change(screen.getByLabelText("Nowe hasło"), {
        target: { value: "a-long-password" },
      });
      fireEvent.click(screen.getByRole("button", { name: "Zapisz hasło" }));

      expect(
        await screen.findByRole("heading", { name: "Hasło zmienione" }),
      ).toBeInTheDocument();
      expect(screen.getByRole("link", { name: "Zaloguj się" })).toHaveAttribute(
        "href",
        "/sign-in",
      );
    });

    it("asks for the address again when the link no longer works", async () => {
      renderFlow("t-1", {
        confirmPasswordReset: vi
          .fn()
          .mockResolvedValue({ kind: "invalid-token" }),
      });

      fireEvent.change(screen.getByLabelText("Nowe hasło"), {
        target: { value: "a-long-password" },
      });
      fireEvent.click(screen.getByRole("button", { name: "Zapisz hasło" }));

      expect(
        await screen.findByRole("heading", { name: "Link przestał działać" }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("button", { name: "Wyślij nowy link" }),
      ).toBeInTheDocument();
      expect(
        screen.queryByRole("button", { name: "Kontynuuj z Google" }),
      ).toBeNull();
    });

    it("says what went wrong when the request fails", async () => {
      renderFlow("t-1");

      fireEvent.change(screen.getByLabelText("Nowe hasło"), {
        target: { value: "a-long-password" },
      });
      fireEvent.click(screen.getByRole("button", { name: "Zapisz hasło" }));

      expect(await screen.findByRole("alert")).toHaveTextContent(
        "Coś poszło nie tak",
      );
    });
  });
});
