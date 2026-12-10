import { fireEvent, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { GlossaryButton } from "@/components/shared/GlossaryButton/GlossaryButton";
import { GlossaryTerm } from "@/components/shared/GlossaryTerm/GlossaryTerm";
import { GLOSSARY_ENTRIES } from "@/constants/glossary";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { GlossaryProvider } from "./GlossaryProvider";

const setup = (sampleQuizHref?: string) =>
  renderWithI18n(
    <MemoryRouter>
      <GlossaryProvider sampleQuizHref={sampleQuizHref}>
        <GlossaryButton />
        {GLOSSARY_ENTRIES.map((entry) => (
          <GlossaryTerm key={entry.id} entryId={entry.id}>
            {`term-${entry.id}`}
          </GlossaryTerm>
        ))}
      </GlossaryProvider>
    </MemoryRouter>,
  );

const openedTerm = () =>
  document.querySelector("[data-opened]")?.querySelector("dt")?.textContent;

describe("<GlossaryProvider />", () => {
  describe("given nothing pressed", () => {
    it("shows no glossary", () => {
      setup();

      expect(screen.queryByRole("dialog")).toBeNull();
    });
  });

  describe("when a term is pressed", () => {
    it("lists every entry of the app's glossary", () => {
      expect(GLOSSARY_ENTRIES.map(({ id }) => id)).toEqual([
        "orientation",
        "orientation-type",
        "avatar",
        "symbol",
        "matching",
        "answer-weight",
        "category",
        "axis",
        "poles",
        "compass",
        "result-module",
        "quiz-languages",
        "module-header",
        "module-ranking",
        "module-single-axis",
        "module-two-sided-axis",
        "module-axis-set",
        "module-archetype",
        "module-traits",
      ]);
    });

    // A sample, not every entry: one open drawer per entry was too slow for
    // the runners (#551). The first entry, one in the middle shared by the
    // results, and the last; which entry a term opens is the same code for
    // all of them.
    it.each(["orientation", "compass", "module-traits"] as const)(
      "opens the glossary on its entry: %s",
      (id) => {
        const entry = GLOSSARY_ENTRIES.find((candidate) => candidate.id === id);

        setup();
        fireEvent.click(screen.getByRole("button", { name: `term-${id}` }));

        expect(openedTerm()).toBe(entry?.term.message ?? entry?.term.id);
      },
    );
  });

  describe("when Słowniczek is pressed", () => {
    it("opens the full list, with no entry singled out", () => {
      setup();

      fireEvent.click(screen.getByRole("button", { name: "Słowniczek" }));

      expect(screen.getByRole("dialog", { name: "Słowniczek" })).toBeTruthy();
      expect(screen.getAllByRole("term")).toHaveLength(19);
      expect(document.querySelector("[data-opened]")).toBeNull();
    });
  });

  describe("when the glossary is closed", () => {
    it("gives the focus back to the term that opened it", () => {
      setup();
      const term = screen.getByRole("button", { name: "term-axis" });

      term.focus();
      fireEvent.click(term);
      fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });

      expect(screen.queryByRole("dialog")).toBeNull();
      expect(document.activeElement).toBe(term);
    });

    it("closes on a press on the dimmed editor, not inside the drawer", () => {
      setup();

      fireEvent.click(screen.getByRole("button", { name: "Słowniczek" }));
      fireEvent.mouseDown(screen.getByRole("dialog"));
      expect(screen.getByRole("dialog")).toBeTruthy();

      fireEvent.mouseDown(
        screen.getByRole("dialog").parentElement as HTMLElement,
      );
      expect(screen.queryByRole("dialog")).toBeNull();
    });
  });

  describe("given where the sample quiz is", () => {
    it("links to it at the end of the list, and closes as the link leads away", () => {
      setup("/edytor/przyklad");

      fireEvent.click(screen.getByRole("button", { name: "Słowniczek" }));

      expect(
        screen
          .getByRole("link", { name: "Zobacz przykładowy quiz" })
          .getAttribute("href"),
      ).toBe("/edytor/przyklad");

      fireEvent.click(
        screen.getByRole("link", { name: "Zobacz przykładowy quiz" }),
      );
      expect(screen.queryByRole("dialog")).toBeNull();
    });
  });
});
