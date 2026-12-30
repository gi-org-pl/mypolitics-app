import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { createMyQuiz } from "@/utils/my-quizzes/myQuizzes.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { MyQuizKeptCopyAlert } from "./MyQuizKeptCopyAlert";

describe("<MyQuizKeptCopyAlert />", () => {
  describe.each([
    ["signed-out", "zaloguj się, aby go usunąć."],
    ["forbidden", "nie należy do Twojego konta."],
    ["not-draft", "ma już odpowiedzi albo zmienił status."],
    ["refused", "serwis nie przyjął usunięcia."],
  ] as const)("given a copy that stayed as %s", (reason, text) => {
    it("names the quiz and says why", () => {
      renderWithI18n(
        <MyQuizKeptCopyAlert
          keptCopy={{ quiz: createMyQuiz({ title: "Miasto" }), reason }}
          onDismiss={vi.fn()}
        />,
      );

      expect(screen.getByRole("alert")).toHaveTextContent(
        /^Szkic „Miasto” usunięto, ale .+ został: /,
      );
      expect(screen.getByRole("alert")).toHaveTextContent(text);
    });
  });

  describe("given a draft without a title", () => {
    it("names it as the list does, and can be put away", () => {
      const onDismiss = vi.fn();

      renderWithI18n(
        <MyQuizKeptCopyAlert
          keptCopy={{
            quiz: createMyQuiz({ title: undefined }),
            reason: "refused",
          }}
          onDismiss={onDismiss}
        />,
      );

      expect(screen.getByRole("alert")).toHaveTextContent("„Bez tytułu”");
      fireEvent.click(screen.getByRole("button", { name: "Zamknij" }));
      expect(onDismiss).toHaveBeenCalledTimes(1);
    });
  });
});
