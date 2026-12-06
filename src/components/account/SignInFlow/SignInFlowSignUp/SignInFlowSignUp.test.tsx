import { fireEvent, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type { AccountClient } from "@/types/auth";
import { createFakeAuthClient } from "@/utils/vitest/auth/createFakeAuthClient";
import { createSessionValue } from "@/utils/vitest/auth/createSessionValue";
import { renderWithSession } from "@/utils/vitest/auth/renderWithSession";
import { mockResizeObserver } from "@/utils/vitest/mockResizeObserver";

import { SignInFlowSignUp } from "./SignInFlowSignUp";

const renderSignUp = (client: Partial<AccountClient> = {}) => {
  const onProviderSelect = vi.fn();
  const rendered = renderWithSession(
    <MemoryRouter>
      <SignInFlowSignUp
        heading="Załóż konto"
        description="Stwórz własny quiz na myPolitics!"
        signInHref="/sign-in"
        onProviderSelect={onProviderSelect}
      />
    </MemoryRouter>,
    createSessionValue({ client: createFakeAuthClient(client) }),
  );

  return { ...rendered, onProviderSelect };
};

const register = () => {
  fireEvent.change(screen.getByLabelText("Jak mamy się do Ciebie zwracać?"), {
    target: { value: "Ala" },
  });
  fireEvent.change(screen.getByLabelText("E-mail"), {
    target: { value: "ala.nowak@example.com" },
  });
  fireEvent.change(screen.getByLabelText("Hasło"), {
    target: { value: "a-long-password" },
  });
  fireEvent.click(screen.getByRole("checkbox", { name: /16 lat/ }));
  fireEvent.click(screen.getByRole("checkbox", { name: /Akceptuję/ }));
  fireEvent.click(screen.getByRole("button", { name: "Załóż konto" }));
};

describe("SignInFlowSignUp", () => {
  beforeEach(() => {
    mockResizeObserver();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  describe("given the registration card", () => {
    it("hands Google over to the flow", () => {
      const { onProviderSelect } = renderSignUp();

      fireEvent.click(
        screen.getByRole("button", { name: "Kontynuuj z Google" }),
      );

      expect(onProviderSelect).toHaveBeenCalledWith("google");
    });
  });

  describe("when the API accepts the registration", () => {
    it("says where the link went, and sends it again on a press", async () => {
      const { value } = renderSignUp({
        register: vi.fn().mockResolvedValue({ kind: "accepted" }),
        resendVerification: vi.fn().mockResolvedValue({ kind: "accepted" }),
      });

      register();

      expect(
        await screen.findByRole("heading", { name: "Sprawdź e-mail" }),
      ).toBeInTheDocument();

      fireEvent.click(
        screen.getByRole("button", { name: "Wyślij link ponownie" }),
      );

      expect(await screen.findByRole("alert")).toHaveTextContent(
        "Poprzedni link został dezaktywowany",
      );
      expect(value.client.resendVerification).toHaveBeenCalledWith(
        "ala.nowak@example.com",
      );
    });
  });

  describe("when the API refuses the captcha", () => {
    it("says so above the card", async () => {
      renderSignUp({
        register: vi.fn().mockResolvedValue({ kind: "captcha-failed" }),
      });

      register();

      expect(await screen.findByRole("alert")).toHaveTextContent(
        "Nie udało się potwierdzić, że nie jesteś botem",
      );
    });
  });
});
