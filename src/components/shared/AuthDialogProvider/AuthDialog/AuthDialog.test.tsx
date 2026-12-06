import { fireEvent, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { AccountClient } from "@/types/auth";
import { goToUrl } from "@/utils/url/goToUrl";
import { createFakeAuthClient } from "@/utils/vitest/auth/createFakeAuthClient";
import { createSessionValue } from "@/utils/vitest/auth/createSessionValue";
import { renderWithSession } from "@/utils/vitest/auth/renderWithSession";
import { mockResizeObserver } from "@/utils/vitest/mockResizeObserver";

import { AuthDialog } from "./AuthDialog";

vi.mock("@/utils/url/goToUrl", () => ({ goToUrl: vi.fn() }));

const renderDialog = (client: AccountClient = createFakeAuthClient()) => {
  const onClose = vi.fn();
  const rendered = renderWithSession(
    <MemoryRouter initialEntries={["/quizzes?tab=all#top"]}>
      <AuthDialog intent="create-quiz" onClose={onClose} />
    </MemoryRouter>,
    createSessionValue({ client }),
  );

  return { ...rendered, onClose, dialog: screen.getByRole("dialog") };
};

describe("AuthDialog", () => {
  beforeEach(() => {
    mockResizeObserver();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  describe("given it opens", () => {
    it("is a modal dialog in the body, named by the heading and described by the intent's line", () => {
      const { dialog, container } = renderDialog();

      expect(dialog).toHaveAttribute("aria-modal", "true");
      expect(dialog).toHaveAccessibleName("Najpierw zaloguj się");
      expect(dialog).toHaveAccessibleDescription(
        "Quiz zapiszemy na Twoim koncie. Pierwsze logowanie je zakłada.",
      );
      expect(container).not.toContainElement(dialog);
      expect(dialog).toHaveFocus();
    });

    it("draws the handle of the sheet for a phone", () => {
      const { dialog } = renderDialog();

      expect(
        dialog.querySelector('[aria-hidden="true"].md\\:hidden'),
      ).not.toBeNull();
    });
  });

  describe("given Google is chosen", () => {
    it("leaves for Google from the API", () => {
      const client = createFakeAuthClient({
        getGoogleSignInUrl: vi.fn().mockReturnValue("https://api.test/google"),
      });
      const { dialog } = renderDialog(client);

      fireEvent.click(
        within(dialog).getByRole("button", { name: "Kontynuuj z Google" }),
      );

      expect(goToUrl).toHaveBeenCalledWith("https://api.test/google");
    });
  });

  describe("given the close button", () => {
    it("closes", () => {
      const { dialog, onClose } = renderDialog();

      fireEvent.click(within(dialog).getByRole("button", { name: "Zamknij" }));

      expect(onClose).toHaveBeenCalledOnce();
    });
  });

  describe("given Escape", () => {
    it("closes", () => {
      const { dialog, onClose } = renderDialog();

      fireEvent.keyDown(dialog, { key: "Escape" });

      expect(onClose).toHaveBeenCalledOnce();
    });
  });

  describe("given a press on the dimmed page", () => {
    it("closes, while a press inside does not", () => {
      const { dialog, onClose } = renderDialog();

      fireEvent.mouseDown(dialog);
      expect(onClose).not.toHaveBeenCalled();

      fireEvent.mouseDown(dialog.parentElement as HTMLElement);
      expect(onClose).toHaveBeenCalledOnce();
    });
  });

  describe("given the page is leaving for Google", () => {
    it("refuses Escape, the dimmed page and the close button", async () => {
      const { dialog, onClose } = renderDialog();
      fireEvent.click(
        within(dialog).getByRole("button", { name: "Kontynuuj z Google" }),
      );
      await within(dialog).findByRole("button", {
        name: "Czekamy na Google…",
      });

      fireEvent.click(within(dialog).getByRole("button", { name: "Zamknij" }));
      fireEvent.keyDown(dialog, { key: "Escape" });
      fireEvent.mouseDown(dialog.parentElement as HTMLElement);

      expect(onClose).not.toHaveBeenCalled();
    });
  });
});
