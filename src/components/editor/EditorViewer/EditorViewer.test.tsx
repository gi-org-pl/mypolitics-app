import { act, fireEvent, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";

import { GlossaryProvider } from "@/components/shared/GlossaryProvider/GlossaryProvider";
import { ACCOUNT_AUTOSAVE_MAX_WAIT_MS } from "@/constants/editor";
import { EDIT_ONLY_CLASS_NAME } from "@/constants/read-only";
import { AuthSessionContext } from "@/utils/auth/authSessionContext";
import { createTestDraft } from "@/utils/quiz-draft/quizDraft.fixtures";
import { createSampleQuiz } from "@/utils/quiz-draft/sampleQuiz";
import { createAuthAccount } from "@/utils/vitest/auth/createAuthAccount";
import { createSessionValue } from "@/utils/vitest/auth/createSessionValue";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { EditorViewer } from "./EditorViewer";
import type { EditorViewerProps } from "./EditorViewer.types";

const renderViewer = (
  props: Partial<EditorViewerProps> = {},
  address = "/admin/quizzes/s1/editor",
  session = createSessionValue(),
) =>
  renderWithI18n(
    <AuthSessionContext value={session}>
      <MemoryRouter initialEntries={[address]}>
        <GlossaryProvider sampleQuizHref="/">
          <EditorViewer
            draft={createTestDraft()}
            backLink={{ to: "/admin/quizzes/s1", label: "Moderacja" }}
            {...props}
          />
        </GlossaryProvider>
      </MemoryRouter>
    </AuthSessionContext>,
  );

describe("<EditorViewer />", () => {
  describe("given an admin session on a quiz of another account", () => {
    afterEach(() => {
      vi.useRealTimers();
      vi.restoreAllMocks();
    });

    it("sends nothing to the API, however long the quiz is open", async () => {
      vi.useFakeTimers();
      const request = vi.spyOn(XMLHttpRequest.prototype, "open");

      renderViewer(
        {},
        undefined,
        createSessionValue({
          session: {
            status: "signed-in",
            account: createAuthAccount({
              roles: ["ADMIN"],
              signedInWith: "google",
            }),
          },
        }),
      );
      fireEvent.click(screen.getByRole("tab", { name: "Pytania" }));
      fireEvent.change(screen.getByRole("textbox", { name: "Treść pytania" }), {
        target: { value: "Zmiana" },
      });
      await act(() =>
        vi.advanceTimersByTimeAsync(ACCOUNT_AUTOSAVE_MAX_WAIT_MS * 2),
      );

      expect(request).not.toHaveBeenCalled();
    });
  });

  describe("given a quiz that is still a draft", () => {
    it("shows its title, the way back and its questions, without taking edits", () => {
      renderViewer({}, "/admin/quizzes/s1/editor?tab=questions");

      expect(
        screen.getByRole("heading", { level: 1, name: "Jakie miasto chcesz?" }),
      ).toBeInTheDocument();
      expect(screen.getByRole("link", { name: "Moderacja" })).toHaveAttribute(
        "href",
        "/admin/quizzes/s1",
      );
      expect(
        screen.getByRole("textbox", { name: "Treść pytania" }),
      ).toHaveAttribute("readonly");
      expect(
        screen.queryByRole("button", { name: "Dodaj pytanie" }),
      ).not.toBeInTheDocument();
    });

    it("has none of the steps of its author", () => {
      renderViewer();

      expect(
        screen.queryByRole("button", { name: "Wyślij do sprawdzenia" }),
      ).not.toBeInTheDocument();
      expect(
        screen.queryByRole("textbox", { name: "Tytuł quizu" }),
      ).not.toBeInTheDocument();
      expect(
        screen.getByRole("tab", { name: "Podstawy" }),
      ).toHaveAccessibleName("Podstawy");
    });
  });

  describe("when another tab is chosen", () => {
    it("shows its content", () => {
      renderViewer();
      fireEvent.click(screen.getByRole("tab", { name: "Pytania" }));

      expect(
        screen.getByRole("textbox", { name: "Treść pytania" }),
      ).toBeInTheDocument();
    });
  });

  describe("given the controls that change a quiz", () => {
    it.each([
      ["basics", "button", /^Usuń oś:/],
      ["basics", "button", /^Usuń: /],
      ["basics", "toolbar", "Formatowanie"],
      ["basics", "button", "Dodaj język"],
      ["basics", "group", "Nowa oś"],
      ["results", "button", /^Ustawienia modułu:/],
      ["results", "button", /^Przenieś moduł:/],
    ])("does not draw them in %s: %s %s", (tab, role, name) => {
      renderViewer(
        { draft: createSampleQuiz() },
        `/admin/quizzes/s1/editor?tab=${tab}`,
      );

      for (const control of screen.getAllByRole(role, { name, hidden: true })) {
        expect(control.closest("[data-read-only]")).not.toBeNull();
        expect(
          control.closest(`.${CSS.escape(EDIT_ONLY_CLASS_NAME)}`),
        ).not.toBeNull();
      }
    });
  });

  describe("given a quiz without a title", () => {
    it("names it as untitled", () => {
      renderViewer({ draft: { ...createTestDraft(), copies: [] } });

      expect(
        screen.getByRole("heading", { name: "Bez tytułu" }),
      ).toBeInTheDocument();
    });
  });

  describe("given someone who may edit the quiz", () => {
    it("opens it for editing with one button", () => {
      const onEdit = vi.fn();

      renderViewer({ onEdit });
      fireEvent.click(screen.getByRole("button", { name: "Edytuj" }));

      expect(onEdit).toHaveBeenCalledTimes(1);
    });

    it("waits while the quiz is opened", () => {
      renderViewer({ onEdit: vi.fn(), isOpening: true });

      expect(screen.getByRole("button", { name: /Edytuj/ })).toBeDisabled();
    });

    it("says when it could not be opened", () => {
      renderViewer({ onEdit: vi.fn(), isOpenFailed: true });

      expect(
        screen
          .getByText(
            "Nie udało się otworzyć quizu w edytorze. Spróbuj za chwilę.",
          )
          .closest("[role=status]"),
      ).toBeInTheDocument();
    });
  });

  describe("given someone who may only read the quiz", () => {
    it("has no button to edit it", () => {
      renderViewer();

      expect(
        screen.queryByRole("button", { name: "Edytuj" }),
      ).not.toBeInTheDocument();
    });
  });
});
