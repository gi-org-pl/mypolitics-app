import {
  act,
  fireEvent,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { useState } from "react";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";

import type {
  MyQuiz,
  MyQuizOperations,
  MyQuizzesState,
} from "@/types/my-quizzes";
import { createMyQuiz } from "@/utils/my-quizzes/myQuizzes.fixtures";
import { createTestDraft } from "@/utils/quiz-draft/quizDraft.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { MyQuizzes } from "./MyQuizzes";

const QUIZZES = [
  createMyQuiz({ id: "d1", title: "Szkoła marzeń", status: "draft" }),
  createMyQuiz({
    id: "a1",
    source: "account",
    title: "Miasto",
    status: "returned",
    reviewNote: "Pytanie 4 podpowiada.",
  }),
  createMyQuiz({
    id: "a2",
    source: "account",
    title: "Klimat",
    status: "in-review",
  }),
  createMyQuiz({
    id: "a3",
    source: "account",
    title: "Samorząd",
    status: "published",
  }),
];

const createOperations = (
  overrides: Partial<MyQuizOperations> = {},
): MyQuizOperations => ({
  duplicate: vi.fn().mockResolvedValue(true),
  exportFile: vi.fn().mockResolvedValue(true),
  remove: vi.fn().mockResolvedValue(true),
  withdrawDraft: vi.fn().mockResolvedValue(true),
  changeStatus: vi.fn().mockResolvedValue({
    ok: true,
    status: "READY_FOR_REVIEW",
    reviewNote: null,
  }),
  deleteQuiz: vi.fn().mockResolvedValue({ ok: true }),
  checkDraft: vi.fn(),
  sendDraft: vi.fn(),
  checkAccount: vi.fn(),
  importFile: vi.fn().mockResolvedValue({ ok: false, error: "not-json" }),
  ...overrides,
});

const render = (
  state: Partial<MyQuizzesState> = {},
  copyToDevice = vi.fn().mockResolvedValue(undefined),
  operations = createOperations(),
) =>
  renderWithI18n(
    <MemoryRouter>
      <MyQuizzes
        state={{
          isLoading: false,
          quizzes: QUIZZES,
          account: "ready",
          retry: vi.fn(),
          ...state,
        }}
        loadPreview={vi.fn().mockResolvedValue(undefined)}
        copyToDevice={copyToDevice}
        startNewVersion={vi.fn().mockResolvedValue(undefined)}
        operations={operations}
      />
    </MemoryRouter>,
  );

const titles = () =>
  screen
    .getAllByRole("article")
    .map((card) => card.querySelector("h3")?.textContent);

describe("<MyQuizzes />", () => {
  afterEach(() => vi.unstubAllGlobals());

  describe("when one of several picked files is not a quiz", () => {
    it("names it and reads the others", async () => {
      const importFile = vi.fn(async (file: File) =>
        file.name === "notes.json"
          ? { ok: false as const, error: "not-json" as const }
          : { ok: true as const, draft: createTestDraft() },
      );
      const { container } = render(
        {},
        undefined,
        createOperations({ importFile }),
      );

      fireEvent.change(
        container.querySelector("input[type=file]") as HTMLInputElement,
        {
          target: {
            files: ["a.json", "notes.json", "b.json"].map(
              (name) => new File(["{}"], name),
            ),
          },
        },
      );

      expect(await screen.findByRole("alert")).toHaveTextContent(
        "To nie są quizy z edytora: notes.json",
      );
      expect(importFile).toHaveBeenCalledTimes(3);
    });
  });

  describe("given four quizzes", () => {
    it("counts them, offers the filters and lists what needs the author first", () => {
      render();

      expect(screen.getByText("4 quizy")).toBeVisible();
      expect(screen.getByRole("group", { name: "Pokaż quizy" })).toBeVisible();
      expect(titles()).toEqual([
        "Miasto",
        "Szkoła marzeń",
        "Klimat",
        "Samorząd",
      ]);
    });
  });

  describe("when a filter is chosen", () => {
    it("lists only its quizzes", () => {
      render();

      fireEvent.click(screen.getByRole("button", { name: /^Do poprawy/ }));

      expect(titles()).toEqual(["Miasto"]);
    });
  });

  describe("given three quizzes", () => {
    it("has no filters", () => {
      render({ quizzes: QUIZZES.slice(0, 3) });

      expect(screen.queryByRole("group", { name: "Pokaż quizy" })).toBeNull();
    });
  });

  describe("while the drafts are read", () => {
    it("says no count yet", () => {
      render({ isLoading: true, quizzes: [] });

      expect(screen.queryByText(/^\d+ quiz/)).toBeNull();
      expect(screen.getAllByTestId("my-quizzes-skeleton")).toHaveLength(3);
    });
  });

  describe("given no quiz and a known account", () => {
    it("shows the dashed new quiz", () => {
      render({ quizzes: [], account: "signed-out" });

      expect(screen.getByText("0 quizów")).toBeVisible();
      expect(screen.getAllByRole("link", { name: "Nowy quiz" })).toHaveLength(
        2,
      );
    });
  });

  describe("given no quiz yet while the account is read", () => {
    it("waits instead of showing the empty list", () => {
      render({ quizzes: [], account: "loading" });

      expect(screen.getAllByRole("link", { name: "Nowy quiz" })).toHaveLength(
        1,
      );
    });
  });

  describe("given a phone", () => {
    it("lists rows", () => {
      vi.stubGlobal("matchMedia", (query: string) => ({
        matches: query.includes("max-width"),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      }));

      render();

      expect(screen.getByRole("list", { name: "Moje quizy" })).toHaveClass(
        "flex-col",
      );
    });
  });

  describe("when a copy of an account's quiz fails", () => {
    it("says so on the quiz", async () => {
      render();

      fireEvent.click(screen.getByRole("button", { name: "Popraw: Miasto" }));

      await waitFor(() =>
        expect(screen.getByRole("alert")).toHaveTextContent(
          "Nie udało się skopiować quizu na to urządzenie.",
        ),
      );
    });
  });

  describe("when a draft is deleted through the slider", () => {
    it("asks first, then deletes it from the store", async () => {
      const operations = createOperations();
      render({}, undefined, operations);

      fireEvent.click(
        screen.getByRole("button", { name: "Więcej: Szkoła marzeń" }),
      );
      fireEvent.click(screen.getByRole("menuitem", { name: "Usuń" }));

      expect(
        screen.getByRole("dialog", { name: "Usunąć quiz „Szkoła marzeń”?" }),
      ).toBeVisible();
      expect(operations.remove).not.toHaveBeenCalled();

      fireEvent.keyDown(screen.getByRole("slider"), { key: "End" });

      await waitFor(() => expect(operations.remove).toHaveBeenCalledWith("d1"));
    });
  });

  describe("when the deleted quiz is gone", () => {
    const Scene = ({ initialQuizzes }: { initialQuizzes: MyQuiz[] }) => {
      const [quizzes, setQuizzes] = useState(initialQuizzes);

      return (
        <MemoryRouter>
          <MyQuizzes
            state={{
              isLoading: false,
              quizzes,
              account: "ready",
              retry: vi.fn(),
            }}
            loadPreview={vi.fn().mockResolvedValue(undefined)}
            copyToDevice={vi.fn().mockResolvedValue(undefined)}
            startNewVersion={vi.fn().mockResolvedValue(undefined)}
            operations={createOperations({
              remove: async (id) => {
                setQuizzes(quizzes.filter((quiz) => quiz.id !== id));
                return true;
              },
            })}
          />
        </MemoryRouter>
      );
    };

    const deleteQuiz = (title: string) => {
      const more = screen.getByRole("button", { name: `Więcej: ${title}` });

      act(() => more.focus());
      fireEvent.click(more);
      fireEvent.click(screen.getByRole("menuitem", { name: "Usuń" }));
      fireEvent.keyDown(screen.getByRole("slider"), { key: "End" });
    };

    it("moves the focus to the quiz that took its place", async () => {
      renderWithI18n(<Scene initialQuizzes={QUIZZES} />);

      deleteQuiz("Szkoła marzeń");

      await waitFor(() =>
        expect(screen.getByRole("article", { name: "Klimat" })).toHaveFocus(),
      );
      expect(titles()).toEqual(["Miasto", "Klimat", "Samorząd"]);
    });

    it("moves the focus to the list when none is left", async () => {
      renderWithI18n(<Scene initialQuizzes={QUIZZES.slice(0, 1)} />);

      deleteQuiz("Szkoła marzeń");

      await waitFor(() =>
        expect(screen.getByRole("list", { name: "Moje quizy" })).toHaveFocus(),
      );
    });
  });

  describe("when the account keeps the copy of a deleted draft", () => {
    it("says so above the list, by the quiz's title", async () => {
      render(
        {},
        undefined,
        createOperations({
          remove: vi.fn().mockResolvedValue({ keptCopy: "refused" }),
        }),
      );

      fireEvent.click(
        screen.getByRole("button", { name: "Więcej: Szkoła marzeń" }),
      );
      fireEvent.click(screen.getByRole("menuitem", { name: "Usuń" }));
      fireEvent.keyDown(screen.getByRole("slider"), { key: "End" });

      expect(await screen.findByRole("alert")).toHaveTextContent(
        "Szkic „Szkoła marzeń” usunięto, ale quiz na koncie został",
      );
      fireEvent.click(screen.getByRole("button", { name: "Zamknij" }));
      expect(screen.queryByRole("alert")).toBeNull();
    });
  });

  describe("when a quiz that could not be deleted is filtered out", () => {
    it("leaves the focus alone", async () => {
      render(
        {},
        undefined,
        createOperations({ remove: vi.fn().mockResolvedValue(false) }),
      );

      fireEvent.click(
        screen.getByRole("button", { name: "Więcej: Szkoła marzeń" }),
      );
      fireEvent.click(screen.getByRole("menuitem", { name: "Usuń" }));
      fireEvent.keyDown(screen.getByRole("slider"), { key: "End" });
      await screen.findByRole("alert");
      act(() => (document.activeElement as HTMLElement).blur());
      fireEvent.click(screen.getByRole("button", { name: /^Do poprawy/ }));

      expect(titles()).toEqual(["Miasto"]);
      expect(document.body).toHaveFocus();
    });
  });

  describe("when deleting is cancelled", () => {
    it("keeps the draft", () => {
      const operations = createOperations();
      render({}, undefined, operations);

      fireEvent.click(
        screen.getByRole("button", { name: "Więcej: Szkoła marzeń" }),
      );
      fireEvent.click(screen.getByRole("menuitem", { name: "Usuń" }));
      fireEvent.click(screen.getByRole("button", { name: "Anuluj" }));

      expect(operations.remove).not.toHaveBeenCalled();
    });
  });

  describe("when a returned quiz is sent again", () => {
    it("calls the API once and shows it waiting, in place", async () => {
      const operations = createOperations();
      render({}, undefined, operations);

      fireEvent.click(screen.getByRole("button", { name: "Więcej: Miasto" }));
      fireEvent.click(
        screen.getByRole("menuitem", { name: "Wyślij ponownie" }),
      );

      await waitFor(() =>
        expect(screen.queryByText("Pytanie 4 podpowiada.")).toBeNull(),
      );
      expect(operations.changeStatus).toHaveBeenCalledTimes(1);
      expect(operations.changeStatus).toHaveBeenCalledWith(
        "a1",
        "READY_FOR_REVIEW",
      );
      expect(screen.getByRole("article", { name: "Miasto" })).toHaveTextContent(
        "Czeka na sprawdzenie",
      );
    });
  });

  describe("when the API says the quiz's status had changed meanwhile", () => {
    it("reads the account's quizzes again", async () => {
      const retry = vi.fn();
      render(
        { retry },
        undefined,
        createOperations({
          changeStatus: vi
            .fn()
            .mockResolvedValue({ ok: false, error: "conflict" }),
        }),
      );

      fireEvent.click(screen.getByRole("button", { name: "Więcej: Klimat" }));
      fireEvent.click(
        screen.getByRole("menuitem", { name: "Wycofaj ze sprawdzania" }),
      );

      await waitFor(() => expect(retry).toHaveBeenCalledTimes(1));
      expect(screen.queryByRole("alert")).toBeNull();
    });
  });

  describe("given quizzes that can be sent together", () => {
    const DRAFTS = [
      ...QUIZZES,
      createMyQuiz({ id: "d2", title: "Las", status: "draft" }),
      createMyQuiz({ id: "d3", title: "Rzeka", status: "draft" }),
    ];
    const createSendOperations = (
      sendDraft: MyQuizOperations["sendDraft"] = async () => true,
    ) =>
      createOperations({
        checkDraft: async (id) => ({
          blockingCount: id === "d3" ? 3 : 0,
          needsChoice: false,
        }),
        checkAccount: async () => "signed-in",
        sendDraft: vi.fn(sendDraft),
      });

    const openChoice = async () => {
      fireEvent.click(screen.getByRole("button", { name: "Wyślij kilka" }));

      return screen.findByRole("heading", {
        level: 1,
        name: "Wyślij do sprawdzenia",
      });
    };

    it("turns into the choice of those quizzes, and back with the focus", async () => {
      render({ quizzes: DRAFTS }, undefined, createSendOperations());

      expect(await openChoice()).toHaveFocus();
      expect(titles().sort()).toEqual([
        "Las",
        "Miasto",
        "Rzeka",
        "Szkoła marzeń",
      ]);
      expect(screen.queryByRole("group", { name: "Pokaż quizy" })).toBeNull();
      expect(screen.queryByRole("checkbox", { name: "Rzeka" })).toBeNull();
      expect(screen.getByText("Uzupełnij 3 rzeczy, aby wysłać")).toBeVisible();

      fireEvent.click(screen.getByRole("button", { name: "Anuluj" }));

      expect(
        screen.getByRole("heading", { level: 1, name: "Moje quizy" }),
      ).toHaveFocus();
    });

    it("sends the chosen ones after one question and shows what was refused", async () => {
      const operations = createSendOperations(async (id) =>
        id === "d2" ? "in-use" : true,
      );
      render({ quizzes: DRAFTS }, undefined, operations);
      await openChoice();

      fireEvent.click(screen.getByRole("checkbox", { name: "Wszystkie" }));

      expect(screen.getByRole("status")).toHaveTextContent("Zaznaczone: 2 z 2");

      fireEvent.click(screen.getByRole("button", { name: "Wyślij 2" }));
      expect(operations.sendDraft).not.toHaveBeenCalled();
      fireEvent.click(
        within(
          screen.getByRole("dialog", {
            name: "Wysłać 2 quizy do sprawdzenia?",
          }),
        ).getByRole("button", { name: "Wyślij do sprawdzenia" }),
      );

      await screen.findByRole("heading", { level: 1, name: "Moje quizy" });

      expect(operations.sendDraft).toHaveBeenCalledTimes(2);
      expect(screen.getByRole("status")).toHaveTextContent("Wysłano: 1 z 2");

      const alert = screen.getByRole("alert");

      expect(alert.closest("li")).toHaveTextContent("Las");
      fireEvent.click(screen.getByRole("button", { name: "Zamknij" }));
      expect(screen.queryByRole("alert")).toBeNull();
    });

    it("stays with the rest ticked when the connection is gone", async () => {
      render(
        { quizzes: DRAFTS },
        undefined,
        createSendOperations(async () => "unreachable"),
      );
      await openChoice();
      fireEvent.click(screen.getByRole("checkbox", { name: "Wszystkie" }));
      fireEvent.click(screen.getByRole("button", { name: "Wyślij 2" }));
      fireEvent.click(
        within(screen.getByRole("dialog")).getByRole("button", {
          name: "Wyślij do sprawdzenia",
        }),
      );

      expect(await screen.findByRole("alert")).toHaveTextContent(
        "Sprawdź połączenie z internetem i spróbuj ponownie.",
      );
      expect(screen.getByRole("button", { name: "Wyślij 2" })).toBeEnabled();
      expect(screen.getByRole("checkbox", { name: "Las" })).toBeChecked();
    });
  });

  describe.each<[string, Partial<MyQuizzesState>]>([
    ["one quiz to send", { quizzes: [QUIZZES[0], QUIZZES[2]] }],
    ["an author signed out", { account: "signed-out" }],
    ["an account that is still read", { account: "loading" }],
  ])("given %s", (_, state) => {
    it("offers no sending together", () => {
      render(state);

      expect(screen.queryByRole("button", { name: "Wyślij kilka" })).toBeNull();
    });
  });

  describe("when a quiz file is not a quiz", () => {
    it("says so under the title until put away", async () => {
      const { container } = render();
      const picker = container.querySelector(
        "input[type=file]",
      ) as HTMLInputElement;

      fireEvent.change(picker, {
        target: { files: [new File(["x"], "notatki.json")] },
      });

      await waitFor(() =>
        expect(screen.getByRole("alert")).toHaveTextContent(
          "Ten plik nie jest quizem z edytora.",
        ),
      );
      fireEvent.click(screen.getByRole("button", { name: "Zamknij" }));
      expect(screen.queryByRole("alert")).toBeNull();
    });
  });

  describe("when the author asks for the account's quizzes again", () => {
    it("reads them with nothing left out", () => {
      const retry = vi.fn();
      render({ account: "failed", retry });

      fireEvent.click(screen.getByRole("button", { name: "Ponów" }));

      expect(retry).toHaveBeenCalledExactlyOnceWith();
    });
  });
});
