import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { createTestDraft } from "@/utils/quiz-draft/quizDraft.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ReplaceStatus } from "./ReplaceStatus";

describe("<ReplaceStatus />", () => {
  describe("before any replacement", () => {
    it("keeps an empty live region and offers nothing", () => {
      renderWithI18n(<ReplaceStatus onSwap={vi.fn()} />);

      expect(screen.getByRole("status")).toBeEmptyDOMElement();
      expect(screen.queryByRole("button")).toBeNull();
    });
  });

  describe.each([
    ["replaced", false, "Quiz ma teraz treść z pliku quiz.json.", "Cofnij"],
    ["taken back", true, "Wróciła poprzednia treść.", "Ponów"],
  ])("given a content %s", (_name, isUndone, text, action) => {
    it("says which content the draft has and swaps it", () => {
      const onSwap = vi.fn();

      renderWithI18n(
        <ReplaceStatus
          replacement={{
            fileName: "quiz.json",
            other: createTestDraft(),
            isUndone,
          }}
          onSwap={onSwap}
        />,
      );
      fireEvent.click(screen.getByRole("button", { name: action }));

      expect(screen.getByRole("status")).toHaveTextContent(text);
      expect(onSwap).toHaveBeenCalledTimes(1);
    });
  });
});
