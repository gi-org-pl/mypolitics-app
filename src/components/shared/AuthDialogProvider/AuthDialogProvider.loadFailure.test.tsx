import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";

import { AuthSessionProvider } from "@/components/shared/AuthSessionProvider/AuthSessionProvider";
import { useRequireAuth } from "@/utils/auth/useRequireAuth";
import { createFakeAuthClient } from "@/utils/vitest/auth/createFakeAuthClient";

import { AuthDialogProvider } from "./AuthDialogProvider";

// The chunk of the dialog cannot be downloaded: offline, or a new release
// removed the file. A module of its own, as `lazy` keeps what it loaded.
vi.mock("./utils/loadAuthDialog", () => ({
  loadAuthDialog: () => Promise.reject(new Error("Failed to fetch")),
}));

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
});
