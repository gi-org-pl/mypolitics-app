import { i18n } from "@lingui/core";
import { act, fireEvent, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type { AccountClient, TurnstileApi } from "@/types/auth";
import { loadTurnstile } from "@/utils/account/loadTurnstile";
import { createFakeAuthClient } from "@/utils/vitest/auth/createFakeAuthClient";
import { createSessionValue } from "@/utils/vitest/auth/createSessionValue";
import { renderWithSession } from "@/utils/vitest/auth/renderWithSession";
import { mockResizeObserver } from "@/utils/vitest/mockResizeObserver";

import { SignInFlowSignUp } from "./SignInFlowSignUp";

vi.mock("@/utils/account/loadTurnstile", () => ({ loadTurnstile: vi.fn() }));
vi.mock("@/constants/auth", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/constants/auth")>()),
  TURNSTILE_SITE_KEY: "site-key",
}));

const createApi = () => ({
  render: vi.fn<TurnstileApi["render"]>().mockReturnValue("widget-1"),
  reset: vi.fn(),
  remove: vi.fn(),
});

const renderSignUp = async (client: Partial<AccountClient> = {}) => {
  renderWithSession(
    <MemoryRouter>
      <SignInFlowSignUp
        heading="Załóż konto"
        description="Stwórz własny quiz na myPolitics!"
        signInHref="/sign-in"
        onProviderSelect={vi.fn()}
      />
    </MemoryRouter>,
    createSessionValue({ client: createFakeAuthClient(client) }),
  );
  await act(async () => undefined);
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
    act(() => i18n.activate("pl"));
    vi.unstubAllGlobals();
  });

  describe("given the captcha widget failed", () => {
    it("takes the notice away once the widget gives a token", async () => {
      const api = createApi();
      vi.mocked(loadTurnstile).mockResolvedValue(api);
      await renderSignUp();
      const [, widget] = api.render.mock.calls[0];

      act(() => widget["error-callback"]());
      expect(screen.getByRole("alert")).toHaveTextContent(
        "Rejestracja chwilowo nie działa",
      );

      act(() => widget.callback("token"));
      expect(screen.queryByRole("alert")).not.toBeInTheDocument();
      expect(screen.getByRole("button", { name: "Załóż konto" })).toBeEnabled();
    });
  });

  describe("given the captcha script could not be loaded", () => {
    it("takes the notice away once a change of the language brings a token", async () => {
      const api = createApi();
      vi.mocked(loadTurnstile)
        .mockRejectedValueOnce(new Error("offline"))
        .mockResolvedValue(api);
      await renderSignUp();
      expect(screen.getByRole("alert")).toBeInTheDocument();

      await act(async () => i18n.activate("en"));
      expect(screen.getByRole("alert")).toBeInTheDocument();

      act(() => api.render.mock.calls[0][1].callback("token"));
      expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    });
  });

  describe("given the API could not check the captcha", () => {
    it("keeps the notice when the widget gives its next token", async () => {
      const api = createApi();
      vi.mocked(loadTurnstile).mockResolvedValue(api);
      await renderSignUp({
        register: vi.fn().mockResolvedValue({ kind: "captcha-unavailable" }),
      });
      const [, widget] = api.render.mock.calls[0];
      act(() => widget.callback("token-1"));

      register();
      await screen.findByRole("alert");
      await waitFor(() => expect(api.reset).toHaveBeenCalledWith("widget-1"));
      act(() => widget.callback("token-2"));

      expect(screen.getByRole("alert")).toHaveTextContent(
        "Rejestracja chwilowo nie działa",
      );
    });
  });
});
