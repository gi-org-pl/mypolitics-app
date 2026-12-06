import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { QuizDraft } from "@/types/quiz-draft";
import { createTestDraft } from "@/utils/quiz-draft/quizDraft.fixtures";
import { EditorDraftScene } from "@/utils/vitest/editor/EditorDraftScene";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { BasicsDescription } from "./BasicsDescription";

vi.mock("@/components/editor/RichTextField/RichTextField", () => ({
  RichTextField: ({
    label,
    value,
    onChange,
  }: {
    label: string;
    value: string;
    onChange: (markdown: string) => void;
  }) => (
    <textarea
      aria-label={label}
      value={value}
      onChange={(event) => onChange(event.target.value)}
    />
  ),
}));

const setup = (draft: QuizDraft) => {
  const onChange = vi.fn();

  renderWithI18n(
    <EditorDraftScene draft={draft} onChange={onChange}>
      <BasicsDescription />
    </EditorDraftScene>,
  );

  return onChange;
};

describe("<BasicsDescription />", () => {
  describe("given a quiz with a description", () => {
    it("shows it in the Opis section", () => {
      setup({
        ...createTestDraft(),
        copies: [{ key: "description", lang: "pl", value: "**Sześć pytań**" }],
      });

      expect(screen.getByRole("region", { name: "Opis" })).toBeVisible();
      expect(screen.getByRole("textbox", { name: "Opis" })).toHaveValue(
        "**Sześć pytań**",
      );
    });
  });

  describe("when the author writes", () => {
    it("keeps the Markdown as the description in the default language", () => {
      const onChange = setup(createTestDraft());
      const field = screen.getByRole("textbox", { name: "Opis" });

      expect(field).toHaveValue("");

      fireEvent.change(field, { target: { value: "Nowy *opis*" } });

      expect(onChange.mock.lastCall?.[0].copies).toContainEqual({
        key: "description",
        lang: "pl",
        value: "Nowy *opis*",
      });
    });
  });
});
