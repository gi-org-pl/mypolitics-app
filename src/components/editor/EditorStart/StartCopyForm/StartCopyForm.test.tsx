import { fireEvent, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { createSampleQuiz } from "@/utils/quiz-draft/sampleQuiz";
import { mockResizeObserver } from "@/utils/vitest/mockResizeObserver";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { DEFAULT_COPY_PARTS } from "../EditorStart.constants";
import type { StartSource } from "../EditorStart.types";
import { StartCopyForm } from "./StartCopyForm";
import type { StartCopyFormProps } from "./StartCopyForm.types";

const SOURCES: StartSource[] = [
  { key: "sample", kind: "sample", ref: "s", title: "Przykładowy quiz" },
  { key: "draft:a", kind: "draft", ref: "a", title: "Wybory miejskie" },
];

const renderForm = (props: Partial<StartCopyFormProps> = {}) => {
  const handlers = {
    onTitleChange: vi.fn(),
    onQueryChange: vi.fn(),
    onSourceChange: vi.fn(),
    onTogglePart: vi.fn(),
    onPickQuestions: vi.fn(),
  };

  renderWithI18n(
    <StartCopyForm
      title="Kopia"
      sources={SOURCES}
      query=""
      sourceDraft={{ status: "idle" }}
      choice={{ parts: DEFAULT_COPY_PARTS, questionIds: [] }}
      {...handlers}
      {...props}
    />,
  );

  return handlers;
};

describe("<StartCopyForm />", () => {
  // Athena's Checkbox measures a hidden input with a ResizeObserver, which
  // jsdom does not have.
  beforeEach(() => {
    mockResizeObserver();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  describe("given no source chosen", () => {
    it("shows the title of the new quiz and the list of sources, nothing more", () => {
      renderForm();

      expect(
        screen.getByRole("textbox", { name: "Tytuł nowego quizu" }),
      ).toHaveValue("Kopia");
      expect(screen.getAllByRole("radio")).toHaveLength(2);
      expect(screen.queryByRole("status")).not.toBeInTheDocument();
      expect(screen.queryByRole("alert")).not.toBeInTheDocument();
      expect(
        screen.queryByRole("group", { name: "Co skopiować?" }),
      ).not.toBeInTheDocument();
    });
  });

  describe("given a source being read", () => {
    it("says it is loading", () => {
      renderForm({ sourceDraft: { status: "loading" } });

      expect(screen.getByRole("status")).toHaveTextContent("Wczytuję quiz…");
      expect(
        screen.queryByRole("group", { name: "Co skopiować?" }),
      ).not.toBeInTheDocument();
    });
  });

  describe("given a source that could not be read", () => {
    it("asks for another one in an alert", () => {
      renderForm({ sourceDraft: { status: "failed" } });

      expect(screen.getByRole("alert")).toHaveTextContent(
        "Nie udało się wczytać tego quizu. Wybierz inny.",
      );
      expect(
        screen.queryByRole("group", { name: "Co skopiować?" }),
      ).not.toBeInTheDocument();
    });
  });

  describe("given a source that was read", () => {
    it("offers the parts to copy", () => {
      const draft = createSampleQuiz();

      renderForm({
        sourceDraft: { status: "ready", draft },
        choice: {
          parts: DEFAULT_COPY_PARTS,
          questionIds: draft.questions.map(({ id }) => id),
        },
      });

      expect(
        screen.getByRole("group", { name: "Co skopiować?" }),
      ).toBeInTheDocument();
      expect(screen.queryByRole("status")).not.toBeInTheDocument();
      expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    });

    it("passes a toggled part on", () => {
      const draft = createSampleQuiz();
      const { onTogglePart } = renderForm({
        sourceDraft: { status: "ready", draft },
        choice: { parts: DEFAULT_COPY_PARTS, questionIds: [] },
      });

      fireEvent.click(screen.getByRole("checkbox", { name: /^Osie/ }));

      expect(onTogglePart).toHaveBeenCalledWith("axes");
    });
  });

  describe("when the author types the title, searches or chooses a source", () => {
    it("reports each", () => {
      const { onTitleChange, onQueryChange, onSourceChange } = renderForm();

      fireEvent.change(
        screen.getByRole("textbox", { name: "Tytuł nowego quizu" }),
        {
          target: { value: "Inny" },
        },
      );
      fireEvent.change(screen.getByRole("searchbox"), {
        target: { value: "wyb" },
      });
      fireEvent.click(screen.getByRole("radio", { name: /Wybory miejskie/ }));

      expect(onTitleChange).toHaveBeenCalledWith("Inny");
      expect(onQueryChange).toHaveBeenCalledWith("wyb");
      expect(onSourceChange).toHaveBeenCalledWith("draft:a");
    });
  });
});
