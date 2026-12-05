import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";

import { AuthSessionProvider } from "@/components/shared/AuthSessionProvider/AuthSessionProvider";
import { ErrorBoundary } from "@/components/shared/ErrorBoundary/ErrorBoundary";
import { useRequireAuth } from "@/utils/auth/useRequireAuth";
import { createFakeAuthClient } from "@/utils/vitest/auth/createFakeAuthClient";

import { AuthDialogProvider } from "./AuthDialogProvider";

// The chunk of the dialog cannot be downloaded: offline, or a new release
// removed the file. A module of its own, as `lazy` keeps what it loaded.
// Each download fails while the network is "offline", gives a stand-in
// dialog when it is "online", and one that throws while drawing when it is
// "broken".
const network = vi.hoisted(() => ({
  state: "offline" as "offline" | "online" | "broken",
  downloads: 0,
}));

vi.mock("./utils/loadAuthDialog", async () => {
  const { toAuthDialogLoadError } = await import(
    "./utils/toAuthDialogLoadError"
  );
  const BrokenDialog = () => {
    throw new Error("The sign-in flow cannot be drawn");
  };

  return {
    loadAuthDialog: () => {
      network.downloads += 1;

      if (network.state === "offline") {
        return Promise.reject(
          toAuthDialogLoadError(new TypeError("Failed to fetch")),
        );
      }

      return Promise.resolve({
        default:
          network.state === "broken"
            ? BrokenDialog
            : () => <div role="dialog" aria-label="Logowanie" />,
      });
    },
  };
});

const CreateButton = ({ onCreate }: { onCreate: () => void }) => {
  const requireAuth = useRequireAuth();

  return (
    <button type="button" onClick={() => requireAuth("create-quiz", onCreate)}>
      Utwórz quiz
    </button>
  );
};

describe("AuthDialogProvider", () => {
  describe("given the dialog cannot be downloaded", () => {
    it("keeps the page, shows no dialog and does not run the action", async () => {
      vi.spyOn(console, "error").mockImplementation(() => undefined);
      network.state = "offline";
      const onCreate = vi.fn();

      render(
        <I18nProvider i18n={i18n}>
          <MemoryRouter>
            <AuthSessionProvider client={createFakeAuthClient()}>
              <AuthDialogProvider>
                <CreateButton onCreate={onCreate} />
              </AuthDialogProvider>
            </AuthSessionProvider>
          </MemoryRouter>
        </I18nProvider>,
      );
      const opener = screen.getByRole("button", { name: "Utwórz quiz" });

      fireEvent.click(opener);

      await waitFor(() => expect(console.error).toHaveBeenCalled());
      expect(opener).toBeInTheDocument();
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
      expect(onCreate).not.toHaveBeenCalled();
    });
  });

  describe("given the download failed once and works again", () => {
    it("downloads the dialog again on the next request and shows it", async () => {
      vi.spyOn(console, "error").mockImplementation(() => undefined);
      network.state = "offline";
      network.downloads = 0;

      render(
        <I18nProvider i18n={i18n}>
          <MemoryRouter>
            <AuthSessionProvider client={createFakeAuthClient()}>
              <AuthDialogProvider>
                <CreateButton onCreate={vi.fn()} />
              </AuthDialogProvider>
            </AuthSessionProvider>
          </MemoryRouter>
        </I18nProvider>,
      );
      const opener = screen.getByRole("button", { name: "Utwórz quiz" });

      fireEvent.click(opener);
      await waitFor(() => expect(console.error).toHaveBeenCalled());
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

      network.state = "online";
      fireEvent.click(opener);

      expect(
        await screen.findByRole("dialog", { name: "Logowanie" }),
      ).toBeInTheDocument();
      expect(network.downloads).toBe(2);
    });
  });

  describe("given the dialog downloads but fails while drawing", () => {
    it("does not hide the error: it goes on to the error screen around the page", async () => {
      vi.spyOn(console, "error").mockImplementation(() => undefined);
      network.state = "broken";
      const onPageError = vi.fn();

      render(
        <I18nProvider i18n={i18n}>
          <MemoryRouter>
            <ErrorBoundary onError={onPageError}>
              <AuthSessionProvider client={createFakeAuthClient()}>
                <AuthDialogProvider>
                  <CreateButton onCreate={vi.fn()} />
                </AuthDialogProvider>
              </AuthSessionProvider>
            </ErrorBoundary>
          </MemoryRouter>
        </I18nProvider>,
      );

      fireEvent.click(screen.getByRole("button", { name: "Utwórz quiz" }));

      await waitFor(() =>
        expect(onPageError).toHaveBeenCalledWith(
          new Error("The sign-in flow cannot be drawn"),
        ),
      );
    });
  });
});
