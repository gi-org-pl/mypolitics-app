import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { DifferenceFilter } from "@/types/comparison";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import type { ComparisonViewProps } from "../../ResultsComparison.types";
import { ComparisonQuestions } from "./ComparisonQuestions";
import {
  exampleFriendView,
  exampleOrientationView,
  exampleQuiz,
  longFriendView,
} from "./ComparisonQuestions.fixtures";

// Every row of the table "Questions" of the spec, for both kinds of other
// side. The quiz of the example has a question for each case - see its
// fixture.

const HOUSING = "Jaki jest najlepszy sposób na walkę z kryzysem mieszkaniowym?";
const EVERY_TEXT = exampleQuiz.questions.map(({ text }) => text);

const renderView = (props: ComparisonViewProps = exampleOrientationView) =>
  renderWithI18n(<ComparisonQuestions {...props} />);

const getSearch = () => screen.getByRole("searchbox", { name: "Szukaj" });
// A view whose comparison lists the questions of a filter.
const withFilter = (
  view: ComparisonViewProps,
  questionFilter: DifferenceFilter,
): ComparisonViewProps => ({
  ...view,
  comparison: { ...view.comparison, questionFilter },
});

// The word each row says for its agreement, by the text of its question:
// the list is sorted by difference, so rows are compared by question.
const getWordsByText = () =>
  Object.fromEntries(
    getRows().map((row) => [
      getText(row),
      row.querySelector('img:not([alt=""])')?.getAttribute("alt") ??
        row.querySelector("span.sr-only")?.textContent,
    ]),
  );

// The same, from the words of the questions in the order of the quiz.
const toWordsByText = (words: string[]) =>
  Object.fromEntries(EVERY_TEXT.map((text, index) => [text, words[index]]));

// The texts, in no particular order: the list is sorted by difference.
const sorted = (texts: (string | null | undefined)[]) => [...texts].sort();
const queryList = () => screen.queryByRole("list", { name: "Pytania" });

const getRows = () =>
  queryList()
    ? within(queryList() as HTMLElement).getAllByRole("listitem")
    : [];

// The text of the question of a row.
const getText = (row: HTMLElement) => row.querySelector("p")?.textContent;

const getRow = (text: string) =>
  getRows().find((row) => getText(row)?.startsWith(text)) as HTMLElement;

// The card of a row: what carries its tint.
const getCard = (text: string) => getRow(text).firstElementChild;

// The texts of the listed questions.
const getTexts = () => getRows().map(getText);

const search = (text: string) =>
  fireEvent.change(getSearch(), { target: { value: text } });

// Everyone's answers of a row, as a screen reader hears them.
const getAnswerWords = (text: string) =>
  within(getRow(text)).getByTestId("answer-words").textContent;

describe("<ComparisonQuestions />", () => {
  describe("the list", () => {
    it.each([
      ["an orientation", exampleOrientationView],
      ["a friend", exampleFriendView],
    ])(
      "lists every question of the quiz, each a row with its text and nothing to open: %s",
      (_, view) => {
        renderView(view);

        expect(sorted(getTexts())).toEqual(sorted(EVERY_TEXT));
        expect(
          within(queryList() as HTMLElement).queryByRole("button"),
        ).not.toBeInTheDocument();
      },
    );

    it("is a list for a screen reader, with an item per question", () => {
      renderView();

      expect(
        within(queryList() as HTMLElement).getAllByRole("listitem"),
      ).toHaveLength(exampleQuiz.questions.length);
    });

    it("stands under a search field with a label, with nothing searched for", () => {
      renderView();

      expect(getSearch()).toHaveValue("");
    });

    it("stands beside the pills of the filter, with their counts, when the filter can be changed", () => {
      const onQuestionFilterChange = vi.fn();

      renderView({ ...exampleOrientationView, onQuestionFilterChange });

      const pills = within(
        screen.getByRole("group", { name: "Które pytania" }),
      );

      expect(pills.getByRole("button", { name: /^Wszystkie/ })).toHaveAttribute(
        "aria-pressed",
        "true",
      );

      fireEvent.click(pills.getByRole("button", { name: /^Różnice/ }));

      expect(onQuestionFilterChange).toHaveBeenCalledWith(
        DifferenceFilter.Difference,
      );
    });

    it("draws everyone's answers under each question, readable in words", () => {
      renderView(exampleFriendView);

      expect(screen.getAllByTestId("answer-scale").length).toBeGreaterThan(0);
    });

    it("lists every question of a long quiz", () => {
      renderView(longFriendView);

      expect(getRows()).toHaveLength(102);
    });
  });

  describe("a row", () => {
    it("is tinted by its agreement with an orientation, and says it in a word: agree, disagree, or neither", () => {
      renderView();

      expect(getWordsByText()).toEqual(
        toWordsByText([
          "Zgodność",
          "Zgodność",
          "Niezgodność",
          "Niezgodność",
          "Brak porównania",
          "Zgodność",
          "Zgodność",
          "Brak porównania",
        ]),
      );
      expect(getCard(EVERY_TEXT[0])).toHaveClass("bg-emerald-600/5");
      expect(getCard(EVERY_TEXT[2])).toHaveClass("bg-gi-red/5");
      expect(getCard(EVERY_TEXT[4])?.className).not.toContain("bg-");
    });

    it("is tinted by its agreement with a friend, and says it in a word", () => {
      renderView(exampleFriendView);

      expect(getWordsByText()).toEqual(
        toWordsByText([
          "Zgodność",
          "Niezgodność",
          "Zgodność",
          "Niezgodność",
          "Brak porównania",
          "Niezgodność",
          "Zgodność",
          "Brak porównania",
        ]),
      );
    });
  });

  describe("the answers of a row", () => {
    it("say what the taker and a friend chose", () => {
      renderView(exampleFriendView);

      expect(getAnswerWords("Jaka powinna być przyszłość")).toBe(
        "Ty: Dalsza integracja z Unią Europejską. Znajomy: Wyjście z Unii Europejskiej. ",
      );
    });

    it("say every answer of an orientation to the question", () => {
      renderView();

      expect(getAnswerWords("Co najszybciej")).toBe(
        "Ty: Rząd nie powinien interweniować na rynku mieszkaniowym. Progresywizm: Rząd nie powinien interweniować na rynku mieszkaniowym, Uproszczenie prawa budowlanego. ",
      );
    });

    it('say "no answer" for an orientation no answer of the question lists', () => {
      renderView();

      expect(getAnswerWords("Kto powinien ustalać")).toMatch(
        /Progresywizm: brak odpowiedzi\.\s*$/,
      );
    });

    it('say "no answer" for a friend who did not answer the question', () => {
      renderView(exampleFriendView);

      expect(getAnswerWords("Kto powinien ustalać")).toMatch(
        /Znajomy: brak odpowiedzi\.\s*$/,
      );
    });

    it.each([
      ["an orientation", exampleOrientationView],
      ["a friend", exampleFriendView],
    ])(
      'say "no answer" for a taker who skipped the question: %s',
      (_, view) => {
        renderView(view);

        expect(getAnswerWords("Służba wojskowa")).toMatch(
          /^Ty: brak odpowiedzi\./,
        );
      },
    );
  });

  describe("the search", () => {
    it("narrows the list by the text of the question, ignoring case", () => {
      renderView();

      search("UNI");

      expect(getTexts()).toEqual([
        "Unia Europejska dba o demokrację w Polsce.",
        "Jaka powinna być przyszłość Polski w Unii Europejskiej?",
      ]);
      expect(getSearch()).toHaveValue("UNI");
    });

    it("lists every question again when it is cleared", () => {
      renderView();

      search("unia");
      search("");

      expect(sorted(getTexts())).toEqual(sorted(EVERY_TEXT));
    });
  });

  describe("given the filter of differences", () => {
    it("lists only the rows where the answers differ from an orientation", () => {
      renderView(
        withFilter(exampleOrientationView, DifferenceFilter.Difference),
      );

      expect(sorted(getTexts())).toEqual(
        sorted([
          "W większości przypadków mężczyzna powinien być głównym żywicielem rodziny.",
          HOUSING,
        ]),
      );
    });

    it("lists only the rows where the answers differ from a friend", () => {
      renderView(withFilter(exampleFriendView, DifferenceFilter.Difference));

      expect(sorted(getTexts())).toEqual(
        sorted([
          "Jaka powinna być przyszłość Polski w Unii Europejskiej?",
          HOUSING,
          "Co najszybciej obniży ceny mieszkań?",
        ]),
      );
    });
  });

  describe("when the search and the filter are both set", () => {
    it("lists only the rows that pass both", () => {
      renderView(
        withFilter(exampleOrientationView, DifferenceFilter.Difference),
      );

      search("mieszka");

      expect(getTexts()).toEqual([HOUSING]);
    });
  });

  describe("when nothing is left to list", () => {
    it("says so in a line, in place of the list: nothing is found", () => {
      renderView();

      search("podatki");

      expect(screen.getByRole("status")).toHaveTextContent(
        "Brak pytań do pokazania.",
      );
      expect(queryList()).not.toBeInTheDocument();
    });

    it("says so when no row passes both the search and the filter", () => {
      renderView(
        withFilter(exampleOrientationView, DifferenceFilter.Difference),
      );

      search("unia");

      expect(screen.getByRole("status")).toHaveTextContent(
        "Brak pytań do pokazania.",
      );
    });

    it("says so for a quiz with no questions", () => {
      renderView({
        ...exampleOrientationView,
        survey: { ...exampleQuiz, questions: [] },
      });

      expect(screen.getByRole("status")).toHaveTextContent(
        "Brak pytań do pokazania.",
      );
    });

    it("says nothing while there is something to list", () => {
      renderView();

      expect(screen.getByRole("status")).toBeEmptyDOMElement();
    });
  });

  describe("given any comparison", () => {
    it("takes the width of what it is put in, and is a container", () => {
      const { container } = renderView();

      expect(container.firstElementChild).toHaveClass(
        "@container",
        "w-full",
        "min-w-0",
      );
    });
  });
});
