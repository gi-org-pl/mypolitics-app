import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { act, fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { SubmitForReview } from "./SubmitForReview";
import type { SubmitForReviewProps } from "./SubmitForReview.types";

const renderSubmit = (props: Partial<SubmitForReviewProps> = {}) => {
  const onRequestReview = vi.fn(async () => true);
  const onWithdraw = vi.fn(async () => true);

  renderWithI18n(
    <SubmitForReview
      status="draft"
      blockingCount={0}
      onRequestReview={onRequestReview}
      onWithdraw={onWithdraw}
      {...props}
    />,
  );

  return { onRequestReview, onWithdraw };
};

// Athena's Modal leaves the page when its closing transition ends, which
// jsdom never plays.
const closeTransition = () => {
  const overlay = screen.queryByRole("dialog")?.parentElement;

  if (overlay) fireEvent.transitionEnd(overlay);
};

describe("<SubmitForReview />", () => {
  describe("given a draft ready to send", () => {
    it("asks first, then sends", async () => {
      const { onRequestReview } = renderSubmit();

      fireEvent.click(
        screen.getByRole("button", { name: "Wyślij do sprawdzenia" }),
      );
      expect(screen.getByText("Wysłać quiz do sprawdzenia?")).toBeVisible();
      expect(onRequestReview).not.toHaveBeenCalled();

      const buttons = screen.getAllByRole("button", {
        name: "Wyślij do sprawdzenia",
      });
      await act(async () => {
        fireEvent.click(buttons[buttons.length - 1] as HTMLElement);
      });

      expect(onRequestReview).toHaveBeenCalledTimes(1);
      closeTransition();
      expect(screen.queryByRole("dialog")).toBeNull();
    });

    it("sends nothing when the confirmation is cancelled", async () => {
      const { onRequestReview } = renderSubmit();

      fireEvent.click(
        screen.getByRole("button", { name: "Wyślij do sprawdzenia" }),
      );
      fireEvent.click(screen.getByRole("button", { name: "Anuluj" }));

      expect(onRequestReview).not.toHaveBeenCalled();
      closeTransition();
      expect(screen.queryByRole("dialog")).toBeNull();
    });
  });

  describe("given a draft with things that block sending", () => {
    it("cannot be sent", () => {
      renderSubmit({ blockingCount: 2 });

      expect(
        screen.getByRole("button", { name: "Wyślij do sprawdzenia" }),
      ).toBeDisabled();
    });
  });

  describe("given a quiz waiting for review", () => {
    it("offers to withdraw it, after a confirmation", async () => {
      const { onWithdraw } = renderSubmit({ status: "in_review" });

      expect(
        screen.queryByRole("button", { name: "Wyślij do sprawdzenia" }),
      ).toBeNull();
      fireEvent.click(
        screen.getByRole("button", { name: "Wycofaj, aby edytować" }),
      );
      await act(async () => {
        fireEvent.click(screen.getByRole("button", { name: "Wycofaj" }));
      });

      expect(onWithdraw).toHaveBeenCalledTimes(1);
    });
  });

  describe("given an approved quiz", () => {
    it("offers neither", () => {
      renderSubmit({ status: "approved" });

      expect(screen.queryByRole("button")).toBeNull();
    });
  });

  describe("given a draft read from a published quiz the session can replace", () => {
    const versionTarget = {
      surveyId: "live",
      needsOwner: true,
      publishes: true,
    };

    it("offers saving it as a new quiz - the send - in place of the send", async () => {
      const { onRequestReview } = renderSubmit({
        versionTarget,
        onPublishVersion: vi.fn(),
      });

      expect(
        screen.queryByRole("button", { name: "Wyślij do sprawdzenia" }),
      ).toBeNull();
      fireEvent.click(
        screen.getByRole("button", { name: "Zapisz jako nowy quiz" }),
      );
      expect(screen.getByText("Wysłać quiz do sprawdzenia?")).toBeVisible();
      await act(async () => {
        fireEvent.click(
          screen.getByRole("button", { name: "Wyślij do sprawdzenia" }),
        );
      });

      expect(onRequestReview).toHaveBeenCalledTimes(1);
    });

    it("opens the dialog of the new version, which publishes with the reason", async () => {
      const onPublishVersion = vi.fn(async () => ({
        ok: true as const,
        revision: 2,
        surveyId: "v2",
        status: "approved" as const,
      }));

      renderSubmit({ versionTarget, onPublishVersion });
      fireEvent.click(
        screen.getByRole("button", { name: "Opublikuj nową wersję" }),
      );
      fireEvent.change(screen.getByRole("textbox", { name: "Uzasadnienie" }), {
        target: { value: "Nowe pytania" },
      });
      await act(async () => {
        fireEvent.click(screen.getByRole("button", { name: "Opublikuj" }));
      });

      expect(onPublishVersion).toHaveBeenCalledWith("Nowe pytania");
    });

    it("keeps the dialog and its words when a failed try makes the target go", async () => {
      const onVersionTargetStale = vi.fn();
      const onPublishVersion = vi.fn(async () => ({
        ok: false as const,
        error: "source-changed" as const,
      }));
      const props = {
        status: "draft" as const,
        blockingCount: 0,
        onRequestReview: vi.fn(async () => true),
        onWithdraw: vi.fn(async () => true),
        onPublishVersion,
        onVersionTargetStale,
      };
      const { rerender } = renderWithI18n(
        <SubmitForReview {...props} versionTarget={versionTarget} />,
      );

      fireEvent.click(
        screen.getByRole("button", { name: "Opublikuj nową wersję" }),
      );
      fireEvent.change(screen.getByRole("textbox", { name: "Uzasadnienie" }), {
        target: { value: "Powód" },
      });
      await act(async () => {
        fireEvent.click(screen.getByRole("button", { name: "Opublikuj" }));
      });
      rerender(
        <I18nProvider i18n={i18n}>
          <SubmitForReview {...props} versionTarget={undefined} />
        </I18nProvider>,
      );

      expect(onVersionTargetStale).toHaveBeenCalledTimes(1);
      expect(
        screen.getByText(
          "Quiz zmienił się w międzyczasie: nie jest już opublikowany albo ma innego autora.",
        ),
      ).toBeVisible();
    });

    it("shows only the send without a way to publish the version", () => {
      renderSubmit({ versionTarget });

      expect(
        screen.getByRole("button", { name: "Wyślij do sprawdzenia" }),
      ).toBeVisible();
      expect(
        screen.queryByRole("button", { name: "Opublikuj nową wersję" }),
      ).toBeNull();
    });
  });
});
