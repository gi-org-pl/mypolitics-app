import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { createMemoryDraftStore } from "@/services/draft-store/client/createMemoryDraftStore";
import type { DraftOperation } from "@/types/editor";
import { EditorDraftContext } from "@/utils/editor/editorDraftContext";
import { GlossaryContext } from "@/utils/glossary/glossaryContext";
import {
  createTestDraft,
  ORIENTATION_A,
} from "@/utils/quiz-draft/quizDraft.fixtures";

import { EditorOrientationForm } from "./EditorOrientationForm";

const setup = (orientationId?: string) => {
  const apply = vi.fn<(operation: DraftOperation) => void>();
  const onClose = vi.fn();

  render(
    <I18nProvider i18n={i18n}>
      <EditorDraftContext
        value={{
          draft: createTestDraft(),
          status: "saved",
          accountStatus: "off",
          retryAccount: () => undefined,
          reviewProblems: [],
          apply,
          saveNow: async () => true,
          reload: async () => true,
          requestReview: async () => true,
          withdraw: async () => true,
          publishNewVersion: async () => ({ ok: false, error: "remote" }),
          replaceContent: () => undefined,
          swapContent: () => undefined,
          store: createMemoryDraftStore(),
        }}
      >
        <GlossaryContext value={vi.fn()}>
          <EditorOrientationForm
            orientationId={orientationId}
            onClose={onClose}
          />
        </GlossaryContext>
      </EditorDraftContext>
    </I18nProvider>,
  );

  return { apply, onClose };
};

describe("<EditorOrientationForm />", () => {
  describe("given no orientation", () => {
    it("opens the form for a new one", () => {
      setup();

      expect(screen.getByText("Nowa orientacja")).toBeInTheDocument();
      expect(screen.queryByRole("button", { name: "Usuń" })).toBeNull();
    });
  });

  describe("given an orientation of the draft", () => {
    it("opens it, and sends its changes to the draft", () => {
      const { apply, onClose } = setup(ORIENTATION_A);

      expect(screen.getByText("Edytuj orientację")).toBeInTheDocument();
      expect(screen.getByRole("textbox", { name: "Nazwa" })).toHaveValue(
        "Miasto pieszych",
      );
      fireEvent.click(screen.getByRole("button", { name: "Zapisz" }));

      expect(apply).toHaveBeenCalledTimes(1);
      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it("closes with Anuluj, sending nothing", () => {
      const { apply, onClose } = setup(ORIENTATION_A);

      fireEvent.click(screen.getByRole("button", { name: "Anuluj" }));

      expect(apply).not.toHaveBeenCalled();
      expect(onClose).toHaveBeenCalledTimes(1);
    });
  });
});
