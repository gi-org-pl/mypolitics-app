import { act, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { LanguagesSectionProps } from "@/components/editor/LanguagesSection/LanguagesSection.types";
import { createTestDraft } from "@/utils/quiz-draft/quizDraft.fixtures";
import { EditorDraftScene } from "@/utils/vitest/editor/EditorDraftScene";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { BasicsLanguages } from "./BasicsLanguages";

const sections = vi.hoisted(() => [] as LanguagesSectionProps[]);

vi.mock("@/components/editor/LanguagesSection/LanguagesSection", () => ({
  LanguagesSection: (props: LanguagesSectionProps) => {
    sections.push(props);
    return <div>{props.title}</div>;
  },
}));

describe("<BasicsLanguages />", () => {
  describe("given the quiz's languages", () => {
    it("lists them under the glossary term, adds one and removes it with its texts", () => {
      const onChange = vi.fn();

      renderWithI18n(
        <EditorDraftScene draft={createTestDraft()} onChange={onChange}>
          <BasicsLanguages />
        </EditorDraftScene>,
      );

      expect(screen.getByRole("button", { name: /Języki/ })).toBeVisible();
      expect(sections.at(-1)?.languages).toEqual({
        default: "pl",
        supported: ["pl"],
      });

      act(() => sections.at(-1)?.onAdd("en"));

      expect(onChange.mock.lastCall?.[0].languages.supported).toEqual([
        "pl",
        "en",
      ]);

      act(() => sections.at(-1)?.onRemove("en"));

      expect(onChange.mock.lastCall?.[0].languages.supported).toEqual(["pl"]);
    });
  });
});
