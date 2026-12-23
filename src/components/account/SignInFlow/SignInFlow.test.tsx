import { fireEvent, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { AccountClient, SignInError } from "@/types/auth";
import { goToUrl } from "@/utils/url/goToUrl";
import { createAuthAccount } from "@/utils/vitest/auth/createAuthAccount";
import { createFakeAuthClient } from "@/utils/vitest/auth/createFakeAuthClient";
import { createSessionValue } from "@/utils/vitest/auth/createSessionValue";
import { renderWithSession } from "@/utils/vitest/auth/renderWithSession";
import { mockResizeObserver } from "@/utils/vitest/mockResizeObserver";

import { SignInFlow } from "./SignInFlow";

vi.mock("@/utils/url/goToUrl", () => ({ goToUrl: vi.fn() }));

const GOOGLE_URL = "https://api.mypolitics.test/api/v1/session/google";

const MALFORMED = "To nie wygląda na adres e-mail.";

const renderFlow = (
  error?: SignInError,
  isSetupAsked = false,
  client: Partial<AccountClient> = {},
) =>
  renderWithSession(
    <MemoryRouter>
      <SignInFlow
        heading="Zaloguj się"
        description="Jedna linia"
        returnTo="/"
        error={error}
        isSetupAsked={isSetupAsked}
      />
    </MemoryRouter>,
    createSessionValue({
      client: createFakeAuthClient({
        getGoogleSignInUrl: vi.fn().mockReturnValue(GOOGLE_URL),
        ...client,
      }),
    }),
  );

const signInWithPassword = () => {
  fireEvent.change(screen.getByLabelText("E-mail"), {
    target: { value: "ala.nowak@example.com" },
  });
  fireEvent.change(screen.getByLabelText("Hasło"), {
    target: { value: "sekret" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Zaloguj się" }));
};

describe("SignInFlow", () => {
  beforeEach(() => {
    vi.mocked(goToUrl).mockClear();
  });

  describe("given the card", () => {
    it("shows the heading, the line and Google as the only provider", () => {
      renderFlow();

      expect(
        screen.getByRole("heading", { name: "Zaloguj się" }),
      ).toBeInTheDocument();
      expect(screen.getByText("Jedna linia")).toBeInTheDocument();
      expect(
        screen.getByRole("button", { name: "Kontynuuj z Google" }),
      ).toBeInTheDocument();
      expect(screen.queryByRole("button", { name: /Facebook/ })).toBeNull();
      expect(screen.queryByRole("button", { name: /z X/ })).toBeNull();
    });
  });

  describe("given Google is pressed", () => {
    it("leaves for Google and shows it as waiting", () => {
      renderFlow();

      fireEvent.click(
        screen.getByRole("button", { name: "Kontynuuj z Google" }),
      );

      expect(goToUrl).toHaveBeenCalledWith(GOOGLE_URL);
      expect(
        screen.getByRole("button", { name: "Czekamy na Google…" }),
      ).toBeInTheDocument();
    });
  });

  describe("given an error of the last sign-in", () => {
    it("shows it until Google is pressed again", () => {
      renderFlow({ kind: "cancelled", provider: "google" });

      expect(screen.getByRole("alert")).toHaveTextContent(
        "Logowanie przerwane",
      );

      fireEvent.click(
        screen.getByRole("button", { name: "Kontynuuj z Google" }),
      );

      expect(screen.queryByRole("alert")).toBeNull();
    });
  });

  describe("given the API asked for the declarations of a new account", () => {
    // Athena's Checkbox measures its hidden input with a ResizeObserver,
    // which jsdom does not have.
    beforeEach(() => {
      mockResizeObserver();
    });

    afterEach(() => {
      vi.unstubAllGlobals();
    });

    it("shows the step, and cancel brings the card back", () => {
      renderFlow(undefined, true);

      expect(
        screen.getByRole("heading", { name: "Prawie gotowe" }),
      ).toBeInTheDocument();

      fireEvent.click(screen.getByRole("button", { name: "Anuluj" }));

      expect(
        screen.getByRole("button", { name: "Kontynuuj z Google" }),
      ).toBeInTheDocument();
    });

    it("starts Google again once both boxes are ticked", () => {
      renderFlow(undefined, true);

      fireEvent.click(screen.getByRole("checkbox", { name: /16 lat/ }));
      fireEvent.click(screen.getByRole("checkbox", { name: /Akceptuję/ }));
      fireEvent.click(screen.getByRole("button", { name: "Gotowe" }));

      expect(goToUrl).toHaveBeenCalledWith(GOOGLE_URL);
    });
  });

  describe("given a password that works", () => {
    it("hands the account to the session", async () => {
      const account = createAuthAccount({ signedInWith: "password" });
      const { value } = renderFlow(undefined, false, {
        signInWithPassword: vi
          .fn()
          .mockResolvedValue({ kind: "signed-in", account }),
      });

      signInWithPassword();

      await waitFor(() =>
        expect(value.setSignedIn).toHaveBeenCalledWith(account),
      );
    });
  });

  describe("given a password that does not match, after a Google error", () => {
    it("shows the password's error instead of Google's", async () => {
      renderFlow({ kind: "cancelled", provider: "google" }, false, {
        signInWithPassword: vi
          .fn()
          .mockResolvedValue({ kind: "invalid-credentials" }),
      });

      signInWithPassword();

      expect(await screen.findByRole("alert")).toHaveTextContent(
        "Nieprawidłowy e-mail lub hasło",
      );
    });
  });

  describe("given an address the API refused", () => {
    it("says so under the field, each time, and shows no other message", async () => {
      const client = {
        signInWithPassword: vi
          .fn()
          .mockResolvedValue({ kind: "invalid-email" }),
      };
      renderFlow(undefined, false, client);

      for (const times of [1, 2]) {
        screen.getByLabelText("Hasło").focus();
        signInWithPassword();

        expect(client.signInWithPassword).toHaveBeenCalledTimes(times);
        expect(await screen.findByText(MALFORMED)).toBeInTheDocument();
        expect(screen.getByLabelText("E-mail")).toHaveFocus();
      }
      expect(screen.queryByText("Coś poszło nie tak")).toBeNull();
    });
  });

  describe("given an account with two-step sign-in", () => {
    it("asks for the code, and going back gives the card back", async () => {
      renderFlow(undefined, false, {
        signInWithPassword: vi
          .fn()
          .mockResolvedValue({ kind: "mfa-required", challenge: "ch-1" }),
      });

      signInWithPassword();

      expect(
        await screen.findByRole("heading", { name: "Kod z aplikacji" }),
      ).toBeInTheDocument();

      fireEvent.click(
        screen.getByRole("button", { name: "Wróć do logowania" }),
      );

      expect(
        screen.getByRole("button", { name: "Kontynuuj z Google" }),
      ).toBeInTheDocument();
    });
  });

  describe("given the card", () => {
    it("links the registration with the page to come back to", () => {
      renderWithSession(
        <MemoryRouter>
          <SignInFlow
            heading="Zaloguj się"
            description="Jedna linia"
            returnTo="/editor"
          />
        </MemoryRouter>,
      );

      expect(screen.getByRole("link", { name: "Załóż konto" })).toHaveAttribute(
        "href",
        "/sign-up?next=%2Feditor",
      );
    });
  });
});
