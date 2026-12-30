import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";

import {
  EDITOR_LANDING_GENERAL,
  EDITOR_LANDING_ORGANISATIONS,
  EDITOR_LANDING_TEACHERS,
} from "@/constants/editor-landing";
import { EDU_GUIDE_PUBLISHED } from "@/constants/edu-guide";
import type { RequireAuth } from "@/types/auth";
import type { EditorLandingPersona } from "@/types/editor-landing";
import { AuthDialogContext } from "@/utils/auth/authDialogContext";

import { EditorLandingPage } from "./EditorLandingPage";

// Its preposition is tied to the next word.
const REPORT = "Raport z zebranych wyników";

// The page asks for an account before a new quiz, so it stands in the
// dialog's requireAuth, which here keeps the action, as for a visitor.
const renderPage = (persona: EditorLandingPersona) => {
  const requireAuth = vi.fn<RequireAuth>(() => () => undefined);

  const getPage = (shown: EditorLandingPersona) => (
    <I18nProvider i18n={i18n}>
      <AuthDialogContext value={requireAuth}>
        <MemoryRouter>
          <EditorLandingPage persona={shown} />
        </MemoryRouter>
      </AuthDialogContext>
    </I18nProvider>
  );
  const { rerender } = render(getPage(persona));

  return {
    requireAuth,
    showPersona: (next: EditorLandingPersona) => rerender(getPage(next)),
  };
};

// The sections of the page by their headings; the pieces of the editor inside
// the quiz being made are regions named without one.
const getSectionNames = () =>
  screen
    .getAllByRole("region")
    .map(
      (region) =>
        document.getElementById(region.getAttribute("aria-labelledby") ?? "")
          ?.textContent,
    )
    .filter((name) => name !== undefined);

describe("<EditorLandingPage />", () => {
  describe("given the teachers' page", () => {
    it("names the page in its one heading of the first level", () => {
      renderPage(EDITOR_LANDING_TEACHERS);

      expect(
        screen.getAllByRole("heading", { level: 1 }).map((h) => h.textContent),
      ).toEqual(["Quiz na Twoją lekcję"]);
    });

    it("has the examples, the ways to make a quiz, the report, the guide and the questions, in order", () => {
      renderPage(EDITOR_LANDING_TEACHERS);

      const names = getSectionNames();

      expect(names[0]).toBe("Pomysły na lekcję");
      expect(names.slice(-4)).toEqual([
        "Z pomocą AI albo od zera",
        REPORT,
        "Dla nauczycieli i liderów",
        "Pytania i odpowiedzi",
      ]);
      expect(names).not.toContain("Dla kogo");
    });

    it("shows the report of its first quiz, for that author", () => {
      renderPage(EDITOR_LANDING_TEACHERS);

      const section = screen.getByRole("region", { name: /^Raport z/ });

      expect(section).toHaveTextContent(
        "Przygotujemy go na początek rozmowy w Twojej klasie.",
      );
      expect(section).toHaveTextContent("Kim jesteś w „Lalce”?");
    });

    it("shows the example results of its first quiz under its own heading", () => {
      renderPage(EDITOR_LANDING_TEACHERS);

      expect(
        screen.getByRole("heading", {
          level: 2,
          name: "Tak wynik zobaczy uczeń",
        }),
      ).toBeInTheDocument();
    });

    it("asks for an account for a new quiz when a start is pressed", () => {
      const { requireAuth } = renderPage(EDITOR_LANDING_TEACHERS);

      fireEvent.click(screen.getAllByRole("link", { name: "Stwórz quiz" })[0]);

      expect(requireAuth).toHaveBeenCalledWith(
        "create-quiz",
        expect.any(Function),
      );
    });

    it("has a start in the band and in the closing band", () => {
      renderPage(EDITOR_LANDING_TEACHERS);

      expect(screen.getAllByRole("link", { name: "Stwórz quiz" })).toHaveLength(
        2,
      );
    });
  });

  describe("given the general page", () => {
    it("leads to the kinds of author first, and ends with the questions and then the press", () => {
      renderPage(EDITOR_LANDING_GENERAL);

      const names = getSectionNames();

      expect(names[0]).toBe("Dla kogo");
      expect(names.slice(-4)).toEqual([
        "Z pomocą AI albo od zera",
        REPORT,
        "Pytania i odpowiedzi",
        "Piszą o nas",
      ]);
    });

    it("shows the report of the organisations' example, not of its first quiz", () => {
      renderPage(EDITOR_LANDING_GENERAL);

      expect(
        within(
          screen.getByRole("figure", { name: "Przykładowy raport" }),
        ).getByText("Skąd energia dla naszej gminy?"),
      ).toBeInTheDocument();
    });
  });

  describe("given the teachers' page", () => {
    it("links to the guide's page only while it is published", () => {
      renderPage(EDITOR_LANDING_TEACHERS);

      expect(
        screen.queryAllByRole("link", { name: "Zobacz wszystkie materiały" }),
      ).toHaveLength(EDU_GUIDE_PUBLISHED ? 1 : 0);
    });
  });

  describe("given the organisations' page", () => {
    it("ends with the contact block and has no guide", () => {
      renderPage(EDITOR_LANDING_ORGANISATIONS);

      const names = getSectionNames();

      expect(names.at(-1)).toBe("Chcecie zrobić quiz razem z nami?");
      expect(names).not.toContain("Dla nauczycieli i liderów");
    });
  });

  describe("when the page of another kind of author takes its place", () => {
    it("starts the making of a quiz again, with that author's example", () => {
      const { showPersona } = renderPage(EDITOR_LANDING_TEACHERS);
      const getByHand = () =>
        screen.getByRole("radio", { name: /^Samodzielnie/ });

      fireEvent.click(getByHand());
      expect(getByHand()).toBeChecked();

      showPersona(EDITOR_LANDING_ORGANISATIONS);

      expect(getByHand()).not.toBeChecked();
    });
  });
});
