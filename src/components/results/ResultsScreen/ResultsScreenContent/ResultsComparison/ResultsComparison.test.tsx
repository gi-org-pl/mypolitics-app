import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import {
  act,
  fireEvent,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { getResult } from "@/services/api/client/getResult";
import { type ResultLoadResult, ResultLoadStatus } from "@/types/survey";
import { getOrientationMatch } from "@/utils/comparison/orientation/getOrientationMatch";
import { rememberOwnResult } from "@/utils/comparison/own-results/rememberOwnResult";
import { getComparisonStorage } from "@/utils/comparison/people/getComparisonStorage";
import { ResultSourceContext } from "@/utils/module-scene/resultSourceContext";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ResultsComparison } from "./ResultsComparison";
import {
  FRIEND_ID,
  moduleFriendResult,
  moduleOrientations,
  moduleSecondFriendResult,
  moduleTaker,
  SECOND_FRIEND_ID,
  TAKER_ID,
} from "./ResultsComparison.fixtures";
import type { ResultsComparisonProps } from "./ResultsComparison.types";

vi.mock("@/services/api/client/getResult");

const getResultMock = vi.mocked(getResult);

const FRIEND_FIELD = "Identyfikator wyników znajomego";
const READY: ResultLoadResult = {
  status: ResultLoadStatus.Ready,
  result: moduleFriendResult,
};

const renderComparison = (props: Partial<ResultsComparisonProps> = {}) =>
  renderWithI18n(<ResultsComparison {...moduleTaker} {...props} />);

const getTab = (name: string) => screen.getByRole("tab", { name });
const getField = () => screen.getByRole("textbox", { name: FRIEND_FIELD });
const queryBar = () => screen.queryByRole("region", { name: "Zgodność" });
const queryQuestions = () => screen.queryByRole("list", { name: "Pytania" });
// What a screen reader hears of everyone's answers, one entry per row.
const getAnswerWords = () =>
  within(queryQuestions() as HTMLElement)
    .getAllByTestId("answer-words")
    .map((words) => words.textContent);

const enterId = (text: string) =>
  fireEvent.change(getField(), { target: { value: text } });

const pick = (name: string) => {
  fireEvent.click(getTab("Z orientacją"));
  fireEvent.click(screen.getByRole("button", { name }));
};

const compareWithFriend = async () => {
  enterId(FRIEND_ID);
  await waitFor(() => expect(queryBar()).toBeInTheDocument());
};

// A read that ends when the test says so.
const deferRead = () => {
  let resolve: (load: ResultLoadResult) => void = () => undefined;

  getResultMock.mockReturnValueOnce(
    new Promise((done) => {
      resolve = done;
    }),
  );

  return (load: ResultLoadResult) => act(async () => resolve(load));
};

describe("<ResultsComparison />", () => {
  beforeEach(() => {
    localStorage.clear();
    getResultMock.mockReset();
    getResultMock.mockResolvedValue(READY);
  });

  describe("choosing the other side", () => {
    describe("when the tab is opened and no comparison runs", () => {
      it("shows the mode selector: two modes, the friend first and chosen", () => {
        renderComparison();

        expect(
          screen.getAllByRole("tab").map((tab) => tab.textContent),
        ).toEqual(["Ze znajomym", "Z orientacją"]);
        expect(getTab("Ze znajomym")).toHaveAttribute("aria-selected", "true");
        expect(queryBar()).not.toBeInTheDocument();
        expect(getResultMock).not.toHaveBeenCalled();
      });
    });

    describe("given the friend mode", () => {
      it("shows the identifier of the taker with a copy control, and a field for the friend's", () => {
        renderComparison();

        expect(screen.getByText(TAKER_ID)).toBeVisible();
        expect(
          screen.getByRole("button", { name: "Skopiuj identyfikator" }),
        ).toBeEnabled();
        expect(getField()).toHaveValue("");
      });
    });

    describe("when an identifier of a friend is entered and it is one in form", () => {
      it("asks for the result of the friend, once, and says it is on the way", async () => {
        const finish = deferRead();

        renderComparison();
        enterId(FRIEND_ID);

        expect(getResultMock).toHaveBeenCalledExactlyOnceWith(FRIEND_ID, {
          signal: expect.any(AbortSignal),
        });
        expect(screen.getByText("Wczytujemy wynik…")).toBeVisible();
        expect(getField()).toHaveAttribute("readonly");

        await finish(READY);

        expect(getResultMock).toHaveBeenCalledTimes(1);
      });

      it("trims the space around it", () => {
        deferRead();
        renderComparison();

        enterId(`  ${FRIEND_ID}  `);

        expect(getResultMock).toHaveBeenCalledWith(
          FRIEND_ID,
          expect.anything(),
        );
      });
    });

    describe("when the result of the friend is calculated and of the same survey", () => {
      it("starts the comparison", async () => {
        renderComparison();

        await compareWithFriend();

        expect(queryBar()).toBeVisible();
        expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
      });
    });

    describe("when it is the identifier of the taker", () => {
      it("refuses it with a line saying so, and asks for nothing", () => {
        renderComparison();

        enterId(TAKER_ID);

        expect(screen.getByText("To jest Twój identyfikator.")).toBeVisible();
        expect(getResultMock).not.toHaveBeenCalled();
        expect(queryBar()).not.toBeInTheDocument();
      });
    });

    describe("when the result belongs to another survey", () => {
      it("refuses it with a line saying so", async () => {
        getResultMock.mockResolvedValue({
          status: ResultLoadStatus.Ready,
          result: { ...moduleFriendResult, surveyId: "another" },
        });
        renderComparison();

        enterId(FRIEND_ID);

        expect(
          await screen.findByText("Ten wynik pochodzi z innego quizu."),
        ).toBeVisible();
        expect(queryBar()).not.toBeInTheDocument();
      });
    });

    describe("when the result does not exist, cannot be calculated, or cannot be read", () => {
      it.each([
        ["does not exist", { status: ResultLoadStatus.NotFound }],
        ["cannot be read", { status: ResultLoadStatus.Failed }],
        [
          "cannot be calculated",
          {
            status: ResultLoadStatus.Ready,
            result: {
              ...moduleFriendResult,
              isCalculated: false,
              createdAt: "2025-01-01T21:36:58Z",
              answers: [{ questionId: "unknown", answerId: "unknown" }],
            },
          },
        ],
      ] as [string, ResultLoadResult][])(
        "refuses it with a line saying so: it %s",
        async (_, load) => {
          getResultMock.mockResolvedValue(load);
          renderComparison();

          enterId(FRIEND_ID);

          expect(
            await screen.findByText("Nie znaleźliśmy takiego wyniku."),
          ).toBeVisible();
          expect(queryBar()).not.toBeInTheDocument();
          expect(getField()).toHaveValue(FRIEND_ID);
        },
      );

      it("lets another identifier be entered", async () => {
        getResultMock.mockResolvedValueOnce({
          status: ResultLoadStatus.NotFound,
        });
        renderComparison();

        enterId("0b9f3c1e-5a7d-4e2b-9c41-7f6a2d8e1b35");
        await screen.findByText("Nie znaleźliśmy takiego wyniku.");

        await compareWithFriend();

        expect(getResultMock).toHaveBeenCalledTimes(2);
      });
    });

    describe("when another mode is chosen after a refusal, and then the friend mode again", () => {
      it("shows an empty field with the hint: the refused identifier is not kept as if it were fine", () => {
        renderComparison();

        enterId(TAKER_ID);
        fireEvent.click(getTab("Z orientacją"));
        fireEvent.click(getTab("Ze znajomym"));

        expect(getField()).toHaveValue("");
        expect(getField()).toBeValid();
        expect(
          screen.queryByText("To jest Twój identyfikator."),
        ).not.toBeInTheDocument();
        expect(screen.getByText(/^Wymień się identyfikatorami/)).toBeVisible();
      });

      it("asks for the result again when the same identifier is entered again", async () => {
        getResultMock.mockResolvedValueOnce({
          status: ResultLoadStatus.Failed,
        });
        renderComparison();

        enterId(FRIEND_ID);
        await screen.findByText("Nie znaleźliśmy takiego wyniku.");
        fireEvent.click(getTab("Z orientacją"));
        fireEvent.click(getTab("Ze znajomym"));
        await compareWithFriend();

        expect(getResultMock).toHaveBeenCalledTimes(2);
      });
    });

    describe("when the text is not an identifier in form", () => {
      it("makes no request, and the field says it is not an identifier", () => {
        renderComparison();

        enterId("5218cde2-beac");

        expect(
          screen.getByText("To nie jest identyfikator wyników."),
        ).toBeVisible();
        expect(getField()).toBeInvalid();
        expect(getResultMock).not.toHaveBeenCalled();
      });
    });

    describe("given the orientation mode", () => {
      // The header of the quiz is pointed at the two identities, so they are what
      // a result is compared with: no ideology and no trait is offered.
      it("shows a search field and the offered orientations as a list, in the order of the quiz", () => {
        renderComparison();

        fireEvent.click(getTab("Z orientacją"));

        expect(
          screen.getByRole("searchbox", { name: "Szukaj po nazwie" }),
        ).toBeVisible();
        // The closest first: the taker answers as the socialist on three
        // questions of three, and as the liberal on one of four.
        expect(
          screen
            .getAllByTestId("orientation-name")
            .map((name) => name.textContent),
        ).toEqual(["Socjalista", "Liberał"]);
      });

      it("offers no hidden orientation, none that no answer lists, and none the header is not pointed at", () => {
        renderComparison();

        fireEvent.click(getTab("Z orientacją"));

        for (const name of [
          "Anarchista",
          "Ukryta",
          "Lewica",
          "Zieloni",
          "Wolny rynek",
          "Odwaga",
        ]) {
          expect(
            screen.queryByRole("button", { name }),
          ).not.toBeInTheDocument();
        }
      });

      it("narrows the list by name, ignoring case", () => {
        renderComparison();

        fireEvent.click(getTab("Z orientacją"));
        fireEvent.change(screen.getByRole("searchbox"), {
          target: { value: "LIB" },
        });

        expect(
          screen
            .getAllByTestId("orientation-name")
            .map((name) => name.textContent),
        ).toEqual(["Liberał"]);
      });
    });

    describe("when an orientation is picked", () => {
      it("starts the comparison, and asks for nothing", () => {
        renderComparison();

        pick("Liberał");

        expect(queryBar()).toBeVisible();
        expect(getResultMock).not.toHaveBeenCalled();
      });
    });

    describe("given a quiz that offers no orientation", () => {
      it("does not offer the orientation mode", () => {
        renderComparison({
          survey: { ...moduleTaker.survey, orientations: [] },
        });

        expect(screen.queryByRole("tab")).not.toBeInTheDocument();
        expect(getField()).toBeVisible();
      });
    });
  });

  describe("while a comparison runs", () => {
    describe("given a comparison with a friend", () => {
      it("shows the summary on top: the two people, the score in a sentence, the split of the questions, and the control that ends it", async () => {
        renderComparison();

        await compareWithFriend();

        const bar = within(queryBar() as HTMLElement);

        expect(bar.getByRole("img", { name: "Ty" })).toBeInTheDocument();
        expect(bar.getByRole("img", { name: "Znajomy" })).toBeInTheDocument();
        expect(bar.getByText("Znajomy")).toBeVisible();
        // The two chose the same answer of one question of the four both
        // answered.
        expect(bar.getByText("Zgadzacie się w 25%")).toBeVisible();
        expect(bar.getByText("1 taka sama odpowiedź")).toBeVisible();
        expect(bar.getByText("3 różne")).toBeVisible();
        expect(
          bar.getByRole("button", { name: "Cofnij porównanie" }),
        ).toBeEnabled();
      });

      it("shows three views under the bar, the results first: the switch, and the results view", async () => {
        renderComparison();

        await compareWithFriend();

        expect(
          screen.getAllByRole("tab").map((tab) => tab.textContent),
        ).toEqual(["Wyniki", "Pytania", "Podsumowanie"]);
        expect(getTab("Wyniki")).toHaveAttribute("aria-selected", "true");
        expect(screen.getAllByRole("region")[0]).toBe(queryBar());
        // The summary and every module: the cards are in the overview.
        expect(screen.getAllByRole("region")).toHaveLength(
          moduleTaker.resolved.modules.length + 1,
        );
        expect(queryQuestions()).not.toBeInTheDocument();
      });

      it("shows the questions of the quiz with the answers of both, when that view is chosen", async () => {
        renderComparison();

        await compareWithFriend();
        fireEvent.click(getTab("Pytania"));

        expect(getTab("Pytania")).toHaveAttribute("aria-selected", "true");
        expect(
          within(queryQuestions() as HTMLElement).getAllByRole("listitem"),
        ).toHaveLength(moduleTaker.survey.questions.length);
        expect(
          screen.getAllByRole("region").map((region) => region.ariaLabel),
        ).toEqual(["Zgodność"]);

        expect(
          getAnswerWords().every((words) =>
            /^Ty: .+\. Znajomy: .+\.\s*$/.test(words ?? ""),
          ),
        ).toBe(true);
      });

      it("shows the results again when that view is chosen back", async () => {
        renderComparison();

        await compareWithFriend();
        fireEvent.click(getTab("Pytania"));
        fireEvent.click(getTab("Wyniki"));

        expect(queryQuestions()).not.toBeInTheDocument();
        // The summary and every module.
        expect(screen.getAllByRole("region")).toHaveLength(
          moduleTaker.resolved.modules.length + 1,
        );
      });

      it("shows the closest results and the cards of where the two agree and differ, when the overview is chosen", async () => {
        renderComparison();

        await compareWithFriend();
        fireEvent.click(getTab("Podsumowanie"));

        expect(getTab("Podsumowanie")).toHaveAttribute("aria-selected", "true");
        expect(
          screen.getAllByRole("region").map((region) => region.ariaLabel),
        ).toEqual([
          "Zgodność",
          "Najbliższy wynik",
          "Tu się zgadzacie",
          "Tu się różnicie",
        ]);
      });

      it("opens the questions of a card's side from its footer", async () => {
        renderComparison();

        await compareWithFriend();
        fireEvent.click(getTab("Podsumowanie"));
        fireEvent.click(
          screen.getByRole("button", { name: /Wszystkie różnice/ }),
        );

        expect(getTab("Pytania")).toHaveAttribute("aria-selected", "true");
      });

      it("draws every module of the taker with the friend laid over it", async () => {
        renderComparison();

        await compareWithFriend();

        expect(
          screen.getByRole("img", {
            name: "Ekologia: 100%, porównanie z Znajomy: 100%",
          }),
        ).toBeInTheDocument();
        expect(
          screen.getAllByRole("img", { name: /porównanie z Znajomy/ }).length,
        ).toBeGreaterThan(4);
      });
    });

    describe("given a comparison with an orientation", () => {
      it("shows the summary with the orientation, the score said to the taker, and the questions it answers", () => {
        renderComparison();

        pick("Liberał");

        const bar = within(queryBar() as HTMLElement);

        // The score is the liberal's match in the taker's ranking, and four
        // questions have an answer that lists the liberal.
        expect(bar.getByRole("img", { name: "Liberał" })).toBeInTheDocument();
        expect(bar.getByText("Liberał")).toBeVisible();
        expect(
          bar.getByText(
            `Dopasowanie ${getOrientationMatch(moduleTaker.result.scores, "liberal")}%`,
          ),
        ).toBeVisible();
        expect(
          bar.getByText(
            `Odpowiedzi na 4 z ${moduleTaker.survey.questions.length} pytań`,
          ),
        ).toBeVisible();
        expect(
          bar.queryByText(/takie same|taka sama|takich samych/),
        ).toBeNull();
      });

      it("lays an orientation that answers at least 80% of the quiz over the modules, with every view", () => {
        renderComparison();

        pick("Liberał");

        expect(
          screen.getAllByRole("tab").map((tab) => tab.textContent),
        ).toEqual(["Wyniki", "Pytania", "Podsumowanie"]);
        expect(getTab("Wyniki")).toHaveAttribute("aria-selected", "true");
      });

      it("offers the closest other orientations of its type as a quick switch, and the picker", () => {
        renderComparison();

        pick("Liberał");

        const quick = within(
          screen.getByRole("navigation", { name: "Inne orientacje" }),
        );

        expect(quick.getByRole("button", { name: /^Liberał/ })).toHaveAttribute(
          "aria-pressed",
          "true",
        );

        fireEvent.click(quick.getByRole("button", { name: /^Socjalista/ }));

        expect(
          within(queryBar() as HTMLElement).getByText("Socjalista"),
        ).toBeVisible();

        fireEvent.click(screen.getByRole("button", { name: "Wszystkie" }));

        expect(queryBar()).not.toBeInTheDocument();
        expect(getTab("Z orientacją")).toHaveAttribute("aria-selected", "true");
      });

      it("shows the questions first, the overview beside them, and no module, below 80%", () => {
        renderComparison();

        pick("Socjalista");

        expect(
          screen.getAllByRole("region").map((region) => region.ariaLabel),
        ).toEqual(["Zgodność"]);
        expect(
          screen.getAllByRole("tab").map((tab) => tab.textContent),
        ).toEqual(["Pytania", "Podsumowanie"]);
        expect(getTab("Pytania")).toHaveAttribute("aria-selected", "true");
        expect(
          within(queryQuestions() as HTMLElement).getAllByRole("listitem"),
        ).toHaveLength(moduleTaker.survey.questions.length);
      });

      it("shows the answers the orientation stands for beside the answer of the taker in every row", () => {
        renderComparison();

        pick("Socjalista");

        expect(
          getAnswerWords().every((words) =>
            /^Ty: .+\. Socjalista: .+\.\s*$/.test(words ?? ""),
          ),
        ).toBe(true);
      });
    });

    describe("given a comparison with no score", () => {
      it("says that nothing can be compared", () => {
        renderComparison({
          result: { ...moduleTaker.result, answers: [], scores: {} },
        });

        pick("Liberał");

        expect(
          within(queryBar() as HTMLElement).getByText(
            "Nie ma pytań do porównania",
          ),
        ).toBeVisible();
      });
    });

    describe("when the comparison is ended", () => {
      it("shows the mode selector again, with the mode last used", () => {
        renderComparison();

        pick("Liberał");
        fireEvent.click(
          screen.getByRole("button", { name: "Cofnij porównanie" }),
        );

        expect(queryBar()).not.toBeInTheDocument();
        expect(getTab("Z orientacją")).toHaveAttribute("aria-selected", "true");
        expect(screen.getByRole("searchbox")).toBeVisible();
      });

      it("keeps nothing of a friend: the field is empty", async () => {
        renderComparison();

        await compareWithFriend();
        fireEvent.click(
          screen.getByRole("button", { name: "Cofnij porównanie" }),
        );

        expect(getTab("Ze znajomym")).toHaveAttribute("aria-selected", "true");
        expect(getField()).toHaveValue("");
      });

      it("lets another comparison be started, which is the only one that runs", async () => {
        renderComparison();

        pick("Liberał");
        fireEvent.click(
          screen.getByRole("button", { name: "Cofnij porównanie" }),
        );
        fireEvent.click(getTab("Ze znajomym"));
        await compareWithFriend();

        expect(
          screen.getAllByRole("region", { name: "Zgodność" }),
        ).toHaveLength(1);
        expect(
          within(queryBar() as HTMLElement).getByText("Zgadzacie się w 25%"),
        ).toBeVisible();
      });
    });
  });

  describe("when the content of the tab is replaced", () => {
    it("moves the focus to the new content, so it is not lost with the control that had it", async () => {
      const { container } = renderComparison();

      getField().focus();
      await compareWithFriend();

      // The focus moves in an effect after the content is drawn.
      await waitFor(() => expect(container.firstElementChild).toHaveFocus());

      fireEvent.click(
        screen.getByRole("button", { name: "Cofnij porównanie" }),
      );

      await waitFor(() => expect(container.firstElementChild).toHaveFocus());
    });

    it("moves the focus to a comparison asked for from a card, also when it replaces one that runs", async () => {
      const { container, rerender } = renderComparison();
      const ask = (count: number) =>
        rerender(
          <I18nProvider i18n={i18n}>
            <ResultsComparison
              {...moduleTaker}
              request={{
                orientationId: moduleOrientations[count - 1].id,
                count,
              }}
            />
          </I18nProvider>,
        );

      ask(1);
      await waitFor(() => expect(queryBar()).toBeInTheDocument());
      expect(container.firstElementChild).toHaveFocus();

      (document.activeElement as HTMLElement).blur();
      ask(2);

      await waitFor(() => expect(container.firstElementChild).toHaveFocus());
    });

    it("moves the focus to the comparison with another orientation, whose chip is gone from the switch", async () => {
      const { container } = renderComparison();

      pick("Liberał");
      const chip = within(
        screen.getByRole("navigation", { name: "Inne orientacje" }),
      ).getByRole("button", { name: /^Socjalista/ });
      chip.focus();
      fireEvent.click(chip);

      await waitFor(() => expect(container.firstElementChild).toHaveFocus());
    });

    it("leaves the focus alone when the tab is first drawn", () => {
      const { container } = renderComparison();

      expect(container.firstElementChild).not.toHaveFocus();
    });
  });

  describe("the friend", () => {
    it("is kept in this browser only, never in the address or on the screen as an identifier", async () => {
      const address = window.location.href;

      renderComparison();
      await compareWithFriend();

      // The comparison is written in an effect after it is drawn.
      await waitFor(() => expect(window.localStorage).toHaveLength(1));
      expect(window.sessionStorage).toHaveLength(0);
      expect(window.location.href).toBe(address);
      expect(document.body).not.toHaveTextContent(FRIEND_ID);
    });
  });

  describe("given a comparison with a friend", () => {
    beforeEach(() => {
      getResultMock.mockImplementation(async (id) =>
        id === SECOND_FRIEND_ID
          ? {
              status: ResultLoadStatus.Ready,
              result: moduleSecondFriendResult,
            }
          : READY,
      );
    });

    it("adds one more friend through the place for one more person", async () => {
      renderComparison();
      await compareWithFriend();

      fireEvent.click(screen.getByRole("button", { name: "Dodaj osobę" }));
      fireEvent.change(
        within(
          screen.getByRole("region", { name: "Dodaj znajomego" }),
        ).getByRole("textbox", { name: FRIEND_FIELD }),
        { target: { value: SECOND_FRIEND_ID } },
      );

      await waitFor(() =>
        expect(
          within(queryBar() as HTMLElement).getByText("i 2 osoby"),
        ).toBeVisible(),
      );
      expect(
        screen.queryByRole("region", { name: "Dodaj znajomego" }),
      ).not.toBeInTheDocument();
      expect(
        within(screen.getByRole("list", { name: "Znajomi w porównaniu" }))
          .getAllByRole("listitem")
          .map((item) => item.textContent),
      ).toEqual(["Znajomy A", "Znajomy B"]);
    });

    it("renames the friend in place, with the keyboard", async () => {
      renderComparison();
      await compareWithFriend();

      fireEvent.click(
        screen.getByRole("button", { name: "Zmień nazwę: Znajomy" }),
      );
      fireEvent.change(
        screen.getByRole("textbox", { name: "Nazwa: Znajomy" }),
        {
          target: { value: "Ola" },
        },
      );
      fireEvent.submit(screen.getByRole("textbox", { name: "Nazwa: Znajomy" }));

      expect(within(queryBar() as HTMLElement).getByText("Ola")).toBeVisible();
      expect(
        screen.getByRole("button", { name: "Zmień nazwę: Ola" }),
      ).toHaveFocus();
    });

    it("closes the entry of one more friend without adding anyone", async () => {
      renderComparison();
      await compareWithFriend();

      fireEvent.click(screen.getByRole("button", { name: "Dodaj osobę" }));

      expect(
        within(
          screen.getByRole("region", { name: "Dodaj znajomego" }),
        ).getByRole("textbox", { name: FRIEND_FIELD }),
      ).toHaveFocus();

      fireEvent.click(screen.getByRole("button", { name: "Anuluj" }));

      expect(
        screen.queryByRole("region", { name: "Dodaj znajomego" }),
      ).not.toBeInTheDocument();
      expect(queryBar()?.parentElement).toHaveFocus();
      expect(screen.getByRole("button", { name: "Dodaj osobę" })).toBeVisible();
    });
  });

  describe("saving a comparison with friends as a link", () => {
    afterEach(() => {
      vi.unstubAllGlobals();
    });

    it("copies the address of the comparison, with identifiers only, and says so in place", async () => {
      const writeText = vi.fn(async () => undefined);

      vi.stubGlobal("navigator", { clipboard: { writeText } });
      renderComparison();
      await compareWithFriend();

      await act(async () =>
        fireEvent.click(
          screen.getByRole("button", { name: "Zapisz jako link" }),
        ),
      );

      expect(writeText).toHaveBeenCalledWith(
        `${window.location.origin}/results/${TAKER_ID}?compare=${TAKER_ID}.${FRIEND_ID}`,
      );
      expect(
        screen.getByRole("button", { name: "Link skopiowany" }),
      ).toBeVisible();
    });

    it("writes the link out to copy by hand when the browser refuses", async () => {
      vi.stubGlobal("navigator", {
        clipboard: {
          writeText: async () => {
            throw new Error("refused");
          },
        },
      });
      renderComparison();
      await compareWithFriend();

      await act(async () =>
        fireEvent.click(
          screen.getByRole("button", { name: "Zapisz jako link" }),
        ),
      );

      expect(
        screen.getByText(
          `${window.location.origin}/results/${TAKER_ID}?compare=${TAKER_ID}.${FRIEND_ID}`,
        ),
      ).toBeVisible();
      expect(
        screen.getByText(
          "Nie udało się skopiować. Zaznacz link i skopiuj go ręcznie.",
        ),
      ).toBeVisible();
    });

    it("offers no link for an orientation", () => {
      renderComparison();
      pick("Liberał");

      expect(
        screen.queryByRole("button", { name: "Zapisz jako link" }),
      ).not.toBeInTheDocument();
    });
  });

  describe("given a link opened by someone who is not in it", () => {
    const LINK_IDS = [TAKER_ID, FRIEND_ID, SECOND_FRIEND_ID];
    const LINK = LINK_IDS.map((resultId) => ({ resultId }));

    beforeEach(() => {
      getResultMock.mockImplementation(async (id) =>
        id === SECOND_FRIEND_ID
          ? {
              status: ResultLoadStatus.Ready,
              result: moduleSecondFriendResult,
            }
          : READY,
      );
    });

    const renderLink = (props: Partial<ResultsComparisonProps> = {}) =>
      renderWithI18n(
        <MemoryRouter>
          <ResultsComparison {...moduleTaker} linkPeople={LINK} {...props} />
        </MemoryRouter>,
      );

    it("compares everyone of the link by neutral names, nobody being Ty", async () => {
      renderLink();

      await waitFor(() => expect(queryBar()).toBeInTheDocument());

      expect(
        within(queryBar() as HTMLElement).getByTestId("summary-names"),
      ).toHaveTextContent("Znajomy A i 2 osoby");
      expect(
        within(queryBar() as HTMLElement)
          .getAllByTestId("person-avatar")
          .slice(0, 3)
          .map((avatar) => avatar.getAttribute("aria-label")),
      ).toEqual(["Znajomy A", "Znajomy B", "Znajomy C"]);
      expect(queryBar()).not.toHaveTextContent("Ty");
      expect(getResultMock).not.toHaveBeenCalledWith(
        TAKER_ID,
        expect.anything(),
      );
    });

    it("calls the people by the names the link gives them", async () => {
      renderLink({
        linkPeople: [
          { resultId: TAKER_ID },
          { resultId: FRIEND_ID, name: "Ola" },
          { resultId: SECOND_FRIEND_ID },
        ],
      });

      await waitFor(() => expect(queryBar()).toBeInTheDocument());

      expect(
        within(queryBar() as HTMLElement)
          .getAllByTestId("person-avatar")
          .slice(0, 3)
          .map((avatar) => avatar.getAttribute("aria-label")),
      ).toEqual(["Znajomy A", "Ola", "Znajomy C"]);
    });

    it("keeps its copy under the link, not under the result", async () => {
      renderLink();

      await waitFor(() => expect(queryBar()).toBeInTheDocument());

      // The comparison is written in an effect after it is drawn.
      await waitFor(() =>
        expect(
          localStorage.getItem(
            `mypolitics:comparison:link:${LINK_IDS.join(".")}`,
          ),
        ).not.toBeNull(),
      );
      expect(
        localStorage.getItem(`mypolitics:comparison:${TAKER_ID}`),
      ).toBeNull();
    });

    it("offers to add the own result this browser knows, compared with everyone", async () => {
      const ownId = "6b7c8d9e-0f1a-4b2c-9d4e-5f6a7b8c9d0e";

      rememberOwnResult(getComparisonStorage(), {
        surveyId: moduleTaker.survey.id,
        resultId: ownId,
      });
      renderLink();

      await waitFor(() => expect(queryBar()).toBeInTheDocument());

      expect(
        within(
          screen.getByRole("region", { name: "Dołącz do porównania" }),
        ).getByRole("link", { name: "Dodaj swój wynik" }),
      ).toHaveAttribute(
        "href",
        `/results/${ownId}?compare=${ownId}.${LINK_IDS.join(".")}`,
      );
    });

    it("offers the quiz when this browser knows no own result of it", async () => {
      renderWithI18n(
        <MemoryRouter>
          <ResultsComparison
            {...moduleTaker}
            survey={{
              ...moduleTaker.survey,
              slugs: ["qt-2025"],
            }}
            linkPeople={LINK}
          />
        </MemoryRouter>,
      );

      await waitFor(() => expect(queryBar()).toBeInTheDocument());

      expect(
        screen.getByRole("link", { name: "Rozwiąż quiz i dołącz" }),
      ).toHaveAttribute(
        "href",
        `/surveys/qt-2025?compare=${LINK_IDS.join(".")}`,
      );
    });

    it("names whoever of the link cannot be read, and compares the others", async () => {
      getResultMock.mockImplementation(async (id) =>
        id === SECOND_FRIEND_ID ? { status: ResultLoadStatus.NotFound } : READY,
      );
      renderLink();

      await waitFor(() => expect(queryBar()).toBeInTheDocument());

      expect(
        screen.getByText("Nie udało się wczytać wyniku: Znajomy C"),
      ).toBeVisible();
      expect(
        within(queryBar() as HTMLElement).getByTestId("summary-names"),
      ).toHaveTextContent("Znajomy A i Znajomy B");
    });
  });

  describe("given the result of somebody else, opened without a link", () => {
    const renderOthers = () =>
      renderWithI18n(
        <MemoryRouter>
          <ResultSourceContext value={{ ...moduleTaker, isOwn: false }}>
            <ResultsComparison {...moduleTaker} />
          </ResultSourceContext>
        </MemoryRouter>,
      );

    const getNames = () =>
      within(queryBar() as HTMLElement).getByTestId("summary-names");

    it("compares the two by neutral names, nobody being the viewer", async () => {
      renderOthers();
      await compareWithFriend();

      expect(getNames()).toHaveTextContent("Znajomy A i Znajomy B");
      expect(queryBar()).toHaveTextContent("Zgadzają się w");

      fireEvent.click(getTab("Pytania"));

      expect(getAnswerWords()[0]).toMatch(/^Znajomy A: .* Znajomy B: /);

      fireEvent.click(getTab("Podsumowanie"));

      expect(
        screen.getByRole("region", { name: "Tu się zgadzają" }),
      ).toBeVisible();
    });

    it("names the identifier to hand over as the one of this result, not the viewer's", async () => {
      renderOthers();

      expect(
        screen.getByRole("group", { name: "Identyfikator tego wyniku" }),
      ).toHaveTextContent(TAKER_ID);

      await compareWithFriend();
      fireEvent.click(screen.getByRole("button", { name: "Dodaj osobę" }));

      expect(
        screen.getByRole("group", { name: "Identyfikator tego wyniku" }),
      ).toHaveTextContent(TAKER_ID);
    });

    it("refuses the identifier of the page as a result already in the comparison, before one starts and in it", async () => {
      renderOthers();
      enterId(TAKER_ID);

      expect(
        screen.getByText("Ten wynik jest już w porównaniu."),
      ).toBeVisible();
      expect(getResultMock).not.toHaveBeenCalled();

      await compareWithFriend();
      fireEvent.click(screen.getByRole("button", { name: "Dodaj osobę" }));
      enterId(TAKER_ID);

      expect(
        screen.getByText("Ten wynik jest już w porównaniu."),
      ).toBeVisible();
    });

    it("offers the viewer to join", async () => {
      renderOthers();
      await compareWithFriend();

      expect(
        screen.getByRole("region", { name: "Dołącz do porównania" }),
      ).toBeVisible();
    });

    it("compares that person with an orientation, still not calling them the viewer", () => {
      renderOthers();
      pick("Socjalista");

      expect(getNames()).toHaveTextContent("Znajomy i Socjalista");
      expect(
        screen.queryByRole("region", { name: "Dołącz do porównania" }),
      ).not.toBeInTheDocument();
    });

    it("adds one more friend under the next letter", async () => {
      renderOthers();
      await compareWithFriend();
      getResultMock.mockResolvedValue({
        status: ResultLoadStatus.Ready,
        result: moduleSecondFriendResult,
      });
      fireEvent.click(screen.getByRole("button", { name: "Dodaj osobę" }));
      enterId(SECOND_FRIEND_ID);

      await waitFor(() =>
        expect(getNames()).toHaveTextContent("Znajomy A i 2 osoby"),
      );
    });

    it("keeps the names when the comparison is ended and started again, and after a reload", async () => {
      const { unmount } = renderOthers();

      await compareWithFriend();
      fireEvent.click(
        screen.getByRole("button", { name: "Cofnij porównanie" }),
      );
      await compareWithFriend();

      expect(getNames()).toHaveTextContent("Znajomy A i Znajomy B");

      unmount();
      renderOthers();
      await waitFor(() => expect(queryBar()).toBeInTheDocument());

      expect(getNames()).toHaveTextContent("Znajomy A i Znajomy B");
    });
  });

  describe("given a link opened on a result of this browser", () => {
    it("adds its people to the comparison kept for the result, with the viewer as Ty, and lets the link go", async () => {
      const keptWhenLetGo: boolean[] = [];
      const onLinkUsed = vi.fn(() => {
        keptWhenLetGo.push(
          (
            localStorage.getItem(`mypolitics:comparison:${TAKER_ID}`) ?? ""
          ).includes(FRIEND_ID),
        );
      });

      rememberOwnResult(getComparisonStorage(), {
        surveyId: moduleTaker.survey.id,
        resultId: TAKER_ID,
      });
      renderComparison({
        linkPeople: [{ resultId: TAKER_ID }, { resultId: FRIEND_ID }],
        onLinkUsed,
      });

      await waitFor(() => expect(queryBar()).toBeInTheDocument());

      expect(
        within(queryBar() as HTMLElement).getByTestId("summary-names"),
      ).toHaveTextContent("Ty i Znajomy");
      // The link is let go in an effect after the comparison is drawn.
      await waitFor(() => expect(onLinkUsed).toHaveBeenCalled());
      expect(keptWhenLetGo).toEqual([true]);
      expect(
        localStorage.getItem(`mypolitics:comparison:${TAKER_ID}`),
      ).not.toBeNull();
    });
  });

  describe("given a group", () => {
    beforeEach(() => {
      getResultMock.mockImplementation(async (id) =>
        id === SECOND_FRIEND_ID
          ? {
              status: ResultLoadStatus.Ready,
              result: moduleSecondFriendResult,
            }
          : READY,
      );
    });

    const openGroup = async () => {
      renderComparison();
      await compareWithFriend();
      fireEvent.click(screen.getByRole("button", { name: "Dodaj osobę" }));
      fireEvent.change(
        within(
          screen.getByRole("region", { name: "Dodaj znajomego" }),
        ).getByRole("textbox", { name: FRIEND_FIELD }),
        { target: { value: SECOND_FRIEND_ID } },
      );
      await waitFor(() =>
        expect(
          within(queryBar() as HTMLElement).getByText("i 2 osoby"),
        ).toBeVisible(),
      );
    };

    it("opens the pair of two friends from a cell of its matrix, nobody being Ty, and goes back to the group", async () => {
      await openGroup();
      fireEvent.click(getTab("Podsumowanie"));
      fireEvent.click(
        screen.getByRole("button", { name: /^Znajomy A i Znajomy B: / }),
      );

      expect(
        within(queryBar() as HTMLElement).getByTestId("summary-names"),
      ).toHaveTextContent("Znajomy A i Znajomy B");
      expect(screen.queryAllByTestId("pair-matrix-cell")).toHaveLength(0);

      fireEvent.click(screen.getByRole("button", { name: "Wróć do grupy" }));

      expect(
        within(queryBar() as HTMLElement).getByText("i 2 osoby"),
      ).toBeVisible();
      expect(screen.getAllByTestId("pair-matrix-cell")).toHaveLength(3);
    });

    it("puts the focus on the summary when a friend is removed", async () => {
      await openGroup();

      const remove = screen.getByRole("button", {
        name: "Usuń z porównania: Znajomy B",
      });

      remove.focus();
      fireEvent.click(remove);

      expect(remove).not.toBeInTheDocument();
      expect(document.activeElement).toBe(queryBar()?.parentElement);
    });
  });
});
