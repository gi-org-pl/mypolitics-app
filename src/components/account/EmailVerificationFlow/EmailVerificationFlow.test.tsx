import { fireEvent, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";

import type { AccountClient } from "@/types/auth";
import { createFakeAuthClient } from "@/utils/vitest/auth/createFakeAuthClient";
import { createSessionValue } from "@/utils/vitest/auth/createSessionValue";
import { renderWithSession } from "@/utils/vitest/auth/renderWithSession";

import { EmailVerificationFlow } from "./EmailVerificationFlow";

const MALFORMED = "To nie wygląda na adres e-mail.";

const renderFlow = (
  token: string | undefined,
  client: Partial<AccountClient> = {},
) =>
  renderWithSession(
    <MemoryRouter>
      <EmailVerificationFlow token={token} />
    </MemoryRouter>,
    createSessionValue({ client: createFakeAuthClient(client) }),
  );

const setPassword = () => {
  fireEvent.change(screen.getByLabelText("Hasło"), {
    target: { value: "a-long-password" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Potwierdź adres" }));
};

describe("EmailVerificationFlow", () => {
  describe("given a link with a token", () => {
    it("asks for the password, then welcomes the person and leads to the sign-in", async () => {
      renderFlow("t-1", {
        verifyEmail: vi.fn().mockResolvedValue({ kind: "done" }),
      });

      expect(
        screen.getByRole("heading", { level: 1, name: "Potwierdź adres" }),
      ).toBeInTheDocument();

      setPassword();

      expect(
        await screen.findByRole("heading", { name: "Witamy na pokładzie!" }),
      ).toBeInTheDocument();
      expect(screen.getByRole("link", { name: "Zaloguj się" })).toHaveAttribute(
        "href",
        "/sign-in",
      );
    });

    it("says what went wrong when the request fails", async () => {
      renderFlow("t-1");

      setPassword();

      expect(await screen.findByRole("alert")).toHaveTextContent(
        "Coś poszło nie tak",
      );
    });
  });

  describe("given an address the API refused", () => {
    it("says so under the field, each time, and shows no other message", async () => {
      const resendVerification = vi
        .fn()
        .mockResolvedValue({ kind: "invalid-email" });
      renderFlow(undefined, { resendVerification });

      for (const email of ["ala@wp.p", "ola@wp.p"]) {
        const field = screen.getByLabelText("E-mail");

        fireEvent.change(field, { target: { value: email } });
        expect(screen.queryByText(MALFORMED)).toBeNull();
        fireEvent.click(
          screen.getByRole("button", { name: "Wyślij nowy link" }),
        );

        expect(await screen.findByText(MALFORMED)).toBeInTheDocument();
        expect(field).toHaveFocus();
        expect(field).toHaveValue(email);
      }
      expect(resendVerification).toHaveBeenCalledTimes(2);
      expect(screen.queryByText("Coś poszło nie tak")).toBeNull();
    });
  });

  describe("given a link that no longer works", () => {
    it("asks for the address and says where the new link went", async () => {
      renderFlow("t-1", {
        verifyEmail: vi.fn().mockResolvedValue({ kind: "invalid-token" }),
        resendVerification: vi.fn().mockResolvedValue({ kind: "accepted" }),
      });

      setPassword();

      expect(
        await screen.findByRole("heading", { name: "Link przestał działać" }),
      ).toBeInTheDocument();

      fireEvent.change(screen.getByLabelText("E-mail"), {
        target: { value: "ala@example.com" },
      });
      fireEvent.click(screen.getByRole("button", { name: "Wyślij nowy link" }));

      expect(
        await screen.findByRole("heading", { name: "Sprawdź e-mail" }),
      ).toBeInTheDocument();
      expect(
        screen.getByText(
          "Wysłaliśmy link na ala@example.com. Kliknij go w ciągu 24 godzin, żeby potwierdzić swój adres e-mail.",
        ),
      ).toBeInTheDocument();
    });
  });
});
