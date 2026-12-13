import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { EditorSaveStatus } from "./EditorSaveStatus";
import type { EditorSaveStatusProps } from "./EditorSaveStatus.types";

const renderStatus = (props: Partial<EditorSaveStatusProps> = {}) =>
  renderWithI18n(
    <EditorSaveStatus
      saveStatus="saved"
      quizStatus="draft"
      isReady={false}
      onRetry={vi.fn()}
      onExport={vi.fn()}
      {...props}
    />,
  );

describe("<EditorSaveStatus />", () => {
  describe("given a saved draft with things left to do", () => {
    it("says it is a saved draft", () => {
      renderStatus();

      expect(screen.getByRole("status")).toHaveTextContent("Szkic · zapisano");
    });
  });

  describe("given a saved draft that is ready", () => {
    it("says it is ready to send", () => {
      renderStatus({ isReady: true });

      expect(screen.getByRole("status")).toHaveTextContent(
        "Gotowe do wysłania · zapisano",
      );
    });
  });

  describe.each(["saving", "unsaved"] as const)(
    "given a draft %s",
    (saveStatus) => {
      it("says it is saving", () => {
        renderStatus({ saveStatus });

        expect(screen.getByRole("status")).toHaveTextContent("Zapisywanie…");
      });
    },
  );

  describe("given a save that failed", () => {
    it("offers a retry and an export of the version in memory", () => {
      const onRetry = vi.fn();
      const onExport = vi.fn();
      renderStatus({ saveStatus: "failed", onRetry, onExport });

      expect(screen.getByRole("status")).toHaveTextContent("Nie zapisano");
      fireEvent.click(screen.getByRole("button", { name: "Ponów" }));
      fireEvent.click(screen.getByRole("button", { name: "Eksportuj" }));

      expect(onRetry).toHaveBeenCalledTimes(1);
      expect(onExport).toHaveBeenCalledTimes(1);
    });
  });

  describe("given a conflict", () => {
    it("offers the export only", () => {
      renderStatus({ saveStatus: "conflict" });

      expect(screen.queryByRole("button", { name: "Ponów" })).toBeNull();
      expect(screen.getByRole("button", { name: "Eksportuj" })).toBeVisible();
    });
  });

  describe("given a draft waiting for review", () => {
    it("says it waits for review", () => {
      renderStatus({ quizStatus: "in_review", saveStatus: "failed" });

      expect(screen.getByRole("status")).toHaveTextContent(
        "Czeka na sprawdzenie",
      );
      expect(screen.queryByRole("button")).toBeNull();
    });
  });

  describe("given a send the API did not take", () => {
    it("says it was not sent, and not that the draft is saved", () => {
      renderStatus({ error: "remote", isReady: true });

      expect(screen.getByRole("status")).toHaveTextContent(
        "Nie wysłano do sprawdzenia - spróbuj za chwilę",
      );
      expect(screen.getByRole("status")).not.toHaveTextContent("zapisano");
    });
  });

  describe("given a send refused for a language the API does not have", () => {
    it("says German cannot be sent yet", () => {
      renderStatus({ error: "unsupported-language" });

      expect(screen.getByRole("status")).toHaveTextContent(
        "Nie wysłano: języka niemieckiego nie da się jeszcze wysłać",
      );
    });
  });

  describe.each([
    ["signed-out", "Nie wysłano: zaloguj się, żeby wysłać quiz do sprawdzenia"],
    [
      "admin-account",
      "Nie wysłano: administrator zalogowany przez Google nie wysyła quizów - zaloguj się hasłem, żeby wysłać quiz do sprawdzenia",
    ],
  ] as const)("given a send refused for the account (%s)", (error, text) => {
    it("says why", () => {
      renderStatus({ error });

      expect(screen.getByRole("status")).toHaveTextContent(text);
    });
  });

  describe("given a send refused because the API still uses what the draft removed", () => {
    it("says so and that a new send will do", () => {
      renderStatus({ error: "in-use", isReady: true });

      expect(screen.getByRole("status")).toHaveTextContent(
        "Nie wysłano: quiz na koncie wciąż używa usuniętej orientacji lub kategorii - wyślij jeszcze raz",
      );
      expect(screen.getByRole("status")).not.toHaveTextContent("zapisano");
    });
  });

  describe("given an error that is not a refused send", () => {
    it("still says the draft is saved", () => {
      renderStatus({ error: "storage" });

      expect(screen.getByRole("status")).toHaveTextContent("Szkic · zapisano");
    });

    it("does not say a send failed while the draft is still being saved", () => {
      renderStatus({ error: "remote", saveStatus: "saving" });

      expect(screen.getByRole("status")).toHaveTextContent("Zapisywanie…");
      expect(screen.getByRole("status")).not.toHaveTextContent("Nie wysłano");
    });
  });

  describe("given a withdrawal the API did not take", () => {
    it("says the quiz still waits", () => {
      renderStatus({ quizStatus: "in_review", error: "remote" });

      expect(screen.getByRole("status")).toHaveTextContent(
        "Czeka na sprawdzenie",
      );
      expect(screen.getByRole("status")).toHaveTextContent(
        "Nie wycofano - spróbuj za chwilę",
      );
    });

    it("says nothing of a withdrawal for another error", () => {
      renderStatus({ quizStatus: "in_review", error: "unsupported-language" });

      expect(screen.getByRole("status")).not.toHaveTextContent("Nie wycofano");
    });
  });
});
