import { fireEvent, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";

import type { MyQuiz, MyQuizLayout } from "@/types/my-quizzes";
import { createMyQuiz } from "@/utils/my-quizzes/myQuizzes.fixtures";
import { createMyQuizChoice } from "@/utils/vitest/my-quizzes/createMyQuizChoice";
import { createMyQuizHandlers } from "@/utils/vitest/my-quizzes/createMyQuizHandlers";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { MyQuizItem } from "./MyQuizItem";
import type { MyQuizItemProps } from "./MyQuizItem.types";

const RETURNED = createMyQuiz({
  id: "a1",
  source: "account",
  status: "returned",
  title: "Miasto",
  reviewNote: "Pytanie 4 podpowiada odpowiedź.",
});

const render = (
  quiz: MyQuiz,
  layout: MyQuizLayout = "card",
  extra: Partial<Pick<MyQuizItemProps, "busy" | "failure" | "choice">> = {},
) => {
  const handlers = createMyQuizHandlers();
  const onDismissFailure = vi.fn();
  const loadPreview = vi.fn().mockResolvedValue({
    colors: [],
    orientations: [],
    questionCount: 7,
  });

  renderWithI18n(
    <MemoryRouter>
      <MyQuizItem
        quiz={quiz}
        layout={layout}
        loadPreview={loadPreview}
        handlers={handlers}
        onDismissFailure={onDismissFailure}
        {...extra}
      />
    </MemoryRouter>,
  );

  return { handlers, loadPreview, onDismissFailure };
};

describe("<MyQuizItem />", () => {
  describe("given a quiz on a computer", () => {
    it("is its card, with the preview it reads", async () => {
      const quiz = createMyQuiz({ id: "d1", title: "Szkoła" });
      const { loadPreview } = render(quiz);

      expect(screen.getByRole("link", { name: "Szkoła" })).toHaveAttribute(
        "href",
        "/editor/d1",
      );
      expect(loadPreview).toHaveBeenCalledWith(quiz);
      await waitFor(() =>
        expect(screen.getByText("7 pytań")).toBeInTheDocument(),
      );
    });
  });

  describe("given a quiz on a phone", () => {
    it("is its row", () => {
      render(createMyQuiz({ title: "Szkoła" }), "row");

      expect(
        screen.getByRole("img", { name: "Na tym urządzeniu" }),
      ).toBeVisible();
    });
  });

  describe.each(["card", "row"] as const)(
    "given a returned quiz of the account (%s)",
    (layout) => {
      it("carries the note, and both the title and 'Popraw' copy it", () => {
        const { handlers } = render(RETURNED, layout);

        expect(
          screen.getByText("Pytanie 4 podpowiada odpowiedź."),
        ).toBeVisible();
        fireEvent.click(screen.getByRole("button", { name: "Popraw: Miasto" }));
        fireEvent.click(screen.getByRole("button", { name: "Miasto" }));

        expect(handlers.onCopy).toHaveBeenNthCalledWith(1, "a1");
        expect(handlers.onCopy).toHaveBeenNthCalledWith(2, "a1");
      });
    },
  );

  describe.each(["card", "row"] as const)(
    "given a quiz its newer version replaced, in a %s",
    (layout) => {
      it("is greyed out and has no action", () => {
        render(
          createMyQuiz({
            id: "a0",
            source: "account",
            status: "replaced",
            title: "Miasto",
          }),
          layout,
        );

        expect(screen.getByRole("article")).toHaveClass("opacity-60");
        expect(screen.queryByRole("button", { name: "Miasto" })).toBeNull();
        expect(screen.getByText("Starsza wersja")).toBeVisible();
      });
    },
  );

  describe.each(["rejected", "removed"] as const)(
    "given a %s quiz of the account",
    (status) => {
      it("carries the reviewer's reason, and 'Popraw' copies it", () => {
        const { handlers } = render({
          ...RETURNED,
          status,
          reviewNote: "Quiz agituje za jednym kandydatem.",
        });

        expect(
          screen.getByText("Quiz agituje za jednym kandydatem."),
        ).toBeVisible();
        fireEvent.click(screen.getByRole("button", { name: "Popraw: Miasto" }));

        expect(handlers.onCopy).toHaveBeenCalledWith("a1");
      });
    },
  );

  describe("given a deletion the API refused with a reason", () => {
    it("says why", () => {
      render(createMyQuiz({ source: "account", title: "Miasto" }), "card", {
        failure: {
          quizKey: "account-q",
          kind: "delete",
          reason: "conflict",
          retry: vi.fn(),
        },
      });

      expect(screen.getByRole("alert")).toHaveTextContent(
        "Tego quizu nie da się już usunąć - ma odpowiedzi albo zmienił się w międzyczasie.",
      );
    });
  });

  describe("given a status change the API refused with a reason", () => {
    it.each([
      ["send", "not-ready", "Nie wysłano: quiz ma braki."],
      ["send", "signed-out", "Sesja wygasła. Zaloguj się ponownie."],
      ["send", "forbidden", "Nie możesz wysłać tego quizu do sprawdzenia."],
      ["withdraw", "signed-out", "Sesja wygasła. Zaloguj się ponownie."],
      [
        "withdraw",
        "forbidden",
        "Nie możesz wycofać tego quizu ze sprawdzania.",
      ],
      // A reason with no words of its own for the task.
      ["withdraw", "conflict", "Nie udało się wycofać quizu ze sprawdzania."],
    ] as const)("says why (%s, %s)", (kind, reason, message) => {
      render(createMyQuiz({ source: "account", title: "Miasto" }), "card", {
        failure: { quizKey: "account-q", kind, reason, retry: vi.fn() },
      });

      expect(screen.getByRole("alert")).toHaveTextContent(message);
    });
  });

  describe("given a quiz without a note", () => {
    it("has no note", () => {
      render(createMyQuiz({ source: "account", status: "draft" }));

      expect(screen.queryByText("Uwagi ze sprawdzenia")).toBeNull();
    });
  });

  describe.each(["card", "row"] as const)(
    "given a task on the quiz that did not work (%s)",
    (layout) => {
      it("says so, with 'Ponów' and a way to put it away", () => {
        const retry = vi.fn();
        const { onDismissFailure } = render(
          createMyQuiz({ title: "Szkoła" }),
          layout,
          { failure: { quizKey: "device-q", kind: "duplicate", retry } },
        );

        expect(screen.getByRole("alert")).toHaveTextContent(
          "Nie udało się zduplikować quizu.",
        );
        fireEvent.click(screen.getByRole("button", { name: "Ponów" }));
        fireEvent.click(screen.getByRole("button", { name: "Zamknij" }));

        expect(retry).toHaveBeenCalledTimes(1);
        expect(onDismissFailure).toHaveBeenCalledTimes(1);
      });
    },
  );

  describe.each(["card", "row"] as const)(
    "given a returned quiz whose copy did not work (%s)",
    (layout) => {
      it("keeps the note's panel and adds the failure under the note", () => {
        render(RETURNED, layout, {
          failure: { quizKey: "account-a1", kind: "copy", retry: vi.fn() },
        });

        expect(screen.getByText("Uwagi ze sprawdzenia")).toBeVisible();
        expect(screen.getByRole("alert")).toHaveTextContent(
          "Nie udało się skopiować quizu na to urządzenie.",
        );
      });
    },
  );

  describe.each(["card", "row"] as const)(
    "while quizzes are chosen for review (%s)",
    (layout) => {
      it("is chosen with its checkbox and opens nothing", () => {
        const choice = createMyQuizChoice();
        const { handlers } = render(RETURNED, layout, { choice });

        expect(screen.queryByRole("button", { name: "Miasto" })).toBeNull();
        expect(screen.queryByRole("button", { name: /^Więcej/ })).toBeNull();
        fireEvent.click(screen.getByRole("checkbox", { name: "Miasto" }));

        expect(choice.onToggle).toHaveBeenCalledTimes(1);
        expect(handlers.onCopy).not.toHaveBeenCalled();
      });

      it("shows the note in one line, with 'Popraw' as its own button", () => {
        const { handlers } = render(RETURNED, layout, {
          choice: createMyQuizChoice(),
        });

        expect(screen.queryByText("Uwagi ze sprawdzenia")).toBeNull();
        expect(screen.getByText("Pytanie 4 podpowiada odpowiedź.")).toHaveClass(
          "truncate",
        );
        fireEvent.click(screen.getByRole("button", { name: "Popraw: Miasto" }));

        expect(handlers.onCopy).toHaveBeenCalledWith("a1");
      });

      it("says what a draft that is not ready lacks", () => {
        render(createMyQuiz({ title: "Szkoła" }), layout, {
          choice: createMyQuizChoice({
            canChoose: false,
            check: { blockingCount: 3, needsChoice: false },
          }),
        });

        expect(screen.queryByRole("checkbox")).toBeNull();
        expect(
          screen.getByText("Uzupełnij 3 rzeczy, aby wysłać"),
        ).toBeVisible();
      });

      it("marks the quiz on its way as busy", () => {
        render(createMyQuiz({ title: "Szkoła" }), layout, {
          choice: createMyQuizChoice({ isSending: true, isLocked: true }),
        });

        expect(screen.getByRole("article")).toHaveAttribute(
          "aria-busy",
          "true",
        );
      });

      it("says why it was not sent, without a retry of its own", () => {
        render(createMyQuiz({ title: "Szkoła" }), layout, {
          choice: createMyQuizChoice(),
          failure: {
            quizKey: "device-q",
            kind: "send",
            reason: "in-use",
            retry: vi.fn(),
          },
        });

        expect(screen.getByRole("alert")).toBeVisible();
        expect(screen.queryByRole("button", { name: "Ponów" })).toBeNull();
      });
    },
  );

  describe("while the quiz is copied", () => {
    it("is busy in its title, 'Popraw' and menu", () => {
      render(RETURNED, "card", { busy: "copy" });

      expect(screen.getByRole("button", { name: "Miasto" })).toBeDisabled();
      expect(
        screen.getByRole("button", { name: "Więcej: Miasto" }),
      ).toBeDisabled();
    });
  });

  describe("given a returned quiz without a title", () => {
    it("names its 'Popraw' as the list does", () => {
      render({ ...RETURNED, title: undefined });

      expect(
        screen.getByRole("button", { name: "Popraw: Bez tytułu" }),
      ).toBeVisible();
    });
  });
});
