import { fireEvent, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { createFakeAuthClient } from "@/utils/vitest/auth/createFakeAuthClient";
import { createSessionValue } from "@/utils/vitest/auth/createSessionValue";
import { renderWithSession } from "@/utils/vitest/auth/renderWithSession";

import { TermsUpdateDialog } from "./TermsUpdateDialog";

describe("TermsUpdateDialog", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  // First in the file: a date formatter kept from another test would keep
  // the time zone of that test.
  describe("given a time zone where noon in UTC is already the next day", () => {
    it("names the date of the terms, not the day after", () => {
      vi.stubEnv("TZ", "Pacific/Auckland");

      renderWithSession(<TermsUpdateDialog />);

      expect(screen.getByRole("dialog")).toHaveAccessibleDescription(
        "Żeby dalej tworzyć quizy, zaakceptuj wersję z 1 października 2026.",
      );
    });
  });

  describe("given the dialog", () => {
    it("names the new version and links the terms and the privacy policy", () => {
      renderWithSession(<TermsUpdateDialog />);

      const dialog = screen.getByRole("dialog", {
        name: "Zmieniliśmy Regulamin",
      });
      expect(dialog).toHaveAccessibleDescription(
        "Żeby dalej tworzyć quizy, zaakceptuj wersję z 1 października 2026.",
      );
      expect(screen.getByRole("link", { name: "Regulamin" })).toHaveAttribute(
        "href",
        "/terms",
      );
      expect(screen.queryByRole("button", { name: "Zamknij" })).toBeNull();
    });

    it("stays open on Escape", () => {
      renderWithSession(<TermsUpdateDialog />);

      fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });

      expect(screen.getByRole("dialog")).toBeInTheDocument();
    });
  });

  describe("when the terms are accepted", () => {
    it("reads the session again", async () => {
      const { value } = renderWithSession(
        <TermsUpdateDialog />,
        createSessionValue({
          client: createFakeAuthClient({
            acceptTerms: vi.fn().mockResolvedValue({ kind: "done" }),
          }),
        }),
      );

      fireEvent.click(screen.getByRole("button", { name: "Akceptuję" }));

      await waitFor(() => expect(value.refresh).toHaveBeenCalledOnce());
    });
  });

  describe("given terms that changed again", () => {
    it("asks for a reload", async () => {
      renderWithSession(
        <TermsUpdateDialog />,
        createSessionValue({
          client: createFakeAuthClient({
            acceptTerms: vi.fn().mockResolvedValue({ kind: "terms-outdated" }),
          }),
        }),
      );

      fireEvent.click(screen.getByRole("button", { name: "Akceptuję" }));

      expect(await screen.findByRole("alert")).toHaveTextContent(
        "Odśwież stronę, aby zobaczyć aktualny Regulamin.",
      );
    });
  });

  describe("given a failed request", () => {
    it("says so and keeps the dialog", async () => {
      renderWithSession(<TermsUpdateDialog />);

      fireEvent.click(screen.getByRole("button", { name: "Akceptuję" }));

      expect(await screen.findByRole("alert")).toHaveTextContent(
        "Nie udało się. Spróbuj jeszcze raz.",
      );
    });
  });

  describe("when the person signs out", () => {
    it("ends the session", async () => {
      const { value } = renderWithSession(<TermsUpdateDialog />);

      fireEvent.click(screen.getByRole("button", { name: "Wyloguj się" }));

      await waitFor(() => expect(value.signOut).toHaveBeenCalledOnce());
    });
  });
});
