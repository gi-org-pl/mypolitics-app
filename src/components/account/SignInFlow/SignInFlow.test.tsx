import { fireEvent, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { SignInError } from "@/types/auth";
import { goToUrl } from "@/utils/url/goToUrl";
import { createFakeAuthClient } from "@/utils/vitest/auth/createFakeAuthClient";
import { createSessionValue } from "@/utils/vitest/auth/createSessionValue";
import { renderWithSession } from "@/utils/vitest/auth/renderWithSession";
import { mockResizeObserver } from "@/utils/vitest/mockResizeObserver";

import { SignInFlow } from "./SignInFlow";

vi.mock("@/utils/url/goToUrl", () => ({ goToUrl: vi.fn() }));

const GOOGLE_URL = "https://api.mypolitics.test/api/v1/session/google";

const renderFlow = (error?: SignInError, isSetupAsked = false) =>
  renderWithSession(
    <SignInFlow
      heading="Zaloguj się"
      description="Jedna linia"
      returnTo="/"
      error={error}
      isSetupAsked={isSetupAsked}
    />,
    createSessionValue({
      client: createFakeAuthClient({
        getGoogleSignInUrl: vi.fn().mockReturnValue(GOOGLE_URL),
      }),
    }),
  );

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
});
