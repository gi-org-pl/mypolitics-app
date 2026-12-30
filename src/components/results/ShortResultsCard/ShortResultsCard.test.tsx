import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { FUNDING_MARKS } from "@/constants/funding";
import type { ShortResults } from "@/types/short-results";
import { getQuizBackground } from "@/utils/quiz-background/getQuizBackground";
import {
  fullShortResults,
  identityShortResults,
  knowledgeShortResults,
  linkedMatchesShortResults,
  longNamesShortResults,
  manyTraitsShortResults,
  minimalShortResults,
  shortResultsBackground,
  unmatchedShortResults,
} from "@/utils/short-results/shortResults.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ShortResultsCard } from "./ShortResultsCard";
import { CARD_BACKGROUND_FRAME } from "./ShortResultsCard.constants";
import { getPanelFade } from "./utils/getPanelFade";

const FM_SENTENCE =
  "Sfinansowano ze środków Narodowego Instytutu Wolności – Centrum Rozwoju Społeczeństwa Obywatelskiego w ramach Rządowego Programu Fundusz Młodzieżowy na lata 2022–2033";

const SLOTS = [
  "short-results-identity",
  "short-results-position",
  "short-results-axes",
  "short-results-matches",
  "short-results-traits",
  "short-results-branding",
];

const renderCard = (
  results: ShortResults,
  quizName = "Test poglądów",
  tags?: string[],
) =>
  renderWithI18n(
    <ShortResultsCard
      results={results}
      quizName={quizName}
      background={shortResultsBackground}
      tags={tags}
    />,
  );

const queryFunding = () => screen.queryByTestId("short-results-funding");

const getSlots = (container: HTMLElement) =>
  [...container.querySelectorAll("[data-testid]")]
    .map((element) => element.getAttribute("data-testid") ?? "")
    .filter((id) => SLOTS.includes(id));

const getDescription = () =>
  screen.getByTestId("short-results-card").getAttribute("aria-label");

describe("<ShortResultsCard />", () => {
  describe("given a quiz that fills every slot", () => {
    it("draws them in the order of the template", () => {
      const { container } = renderCard(fullShortResults);

      expect(getSlots(container)).toEqual(SLOTS);
    });

    it("says in words all that the picture says", () => {
      renderCard(fullShortResults);

      expect(getDescription()).toBe(
        [
          "Skrócone wyniki: Test poglądów",
          "Zielony socjaldemokrata, 82% pewności",
          "Gospodarczo: Umiarkowana lewica, Lewica 68%, Prawica 32%",
          "Światopoglądowo: Umiarkowanie wolnościowo, Wolnościowo 78%, Konserwatywnie 22%",
          "Światopogląd: Progresywizm 71%, Tradycjonalizm 29%",
          "Ustrój: Demokracja 74%, Autorytaryzm 26%",
          "Gospodarka: Regulacjonizm 54%, Leseferyzm 46%",
          "Polityka zagraniczna: Kosmopolityzm 64%, Nacjonalizm 36%",
          "Ekologia: Ekologizm 85%, Produktywizm 15%",
          "Partia Ogrodników 78%, Unia Miast 61%",
          "Zieloni, Równość",
        ].join(". "),
      );
    });
  });

  describe("given a quiz that a programme paid for", () => {
    it.each([
      ["funding-fm", FUNDING_MARKS.fm],
      ["funding-proo", FUNDING_MARKS.proo],
    ])("ends with the signs of the programme of %s", (tag, { shortSet }) => {
      renderCard(fullShortResults, "Test poglądów", ["history", tag]);

      const signs = queryFunding()?.querySelectorAll("img");

      expect(signs).toHaveLength(1);
      expect(signs?.[0]).toHaveAttribute("src", shortSet);
      expect(
        screen
          .getByTestId("short-results-branding")
          .compareDocumentPosition(queryFunding() as HTMLElement),
      ).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
    });

    it("is white above the signs already, where the branding stands", () => {
      renderCard(fullShortResults, "Test poglądów", ["funding-fm"]);

      expect(
        screen
          .getByTestId("short-results-panel-fade")
          .style.getPropertyValue("--fade-end"),
      ).toBe(getPanelFade(true, 1).end);
    });

    it("says who paid at the end of its description", () => {
      renderCard(minimalShortResults, "Test poglądów", ["funding-fm"]);

      expect(getDescription()).toBe(
        `Skrócone wyniki: Test poglądów. Poprawne 73%, Niepoprawne 27%. ${FM_SENTENCE}`,
      );
    });
  });

  describe("given a quiz without a funding tag", () => {
    it.each([
      ["no tags", undefined],
      ["other tags", ["history", "listing", "funding-unknown"]],
    ])("has no marking (%s)", (_, tags) => {
      renderCard(fullShortResults, "Test poglądów", tags);

      expect(queryFunding()).not.toBeInTheDocument();
      expect(getDescription()).not.toContain("Sfinansowano");
    });
  });

  describe("on the background of the quiz", () => {
    // A picture of the card may be taken as soon as it is there, so nothing of
    // the background may be left to measure or to fade in.
    it("draws it whole at once, sharp around the panel and blurred under it", () => {
      const { container } = renderCard(fullShortResults);
      const expected = getQuizBackground({
        ...shortResultsBackground,
        ...CARD_BACKGROUND_FRAME,
        mode: "dark",
      });
      const backgrounds = container.querySelectorAll("[data-style]");

      expect(backgrounds).toHaveLength(2);

      for (const background of backgrounds) {
        const picture = background.querySelector("svg");

        expect(background).toHaveAttribute("data-style", expected.style);
        expect(background).toHaveStyle({ backgroundColor: expected.base });
        expect(picture?.children).toHaveLength(expected.shapes.length);
        expect(picture).not.toHaveClass("opacity-0");
        expect(picture).not.toHaveClass("transition-opacity");
      }

      expect(backgrounds[0].closest(".blur-\\[24px\\]")).toBeNull();
      expect(backgrounds[1].closest(".blur-\\[24px\\]")).not.toBeNull();
    });
  });

  describe("given little to say", () => {
    it.each([
      ["an identity alone", identityShortResults, "huge"],
      ["a score", knowledgeShortResults, "large"],
      ["every slot", fullShortResults, "row"],
    ])("draws the identity in the room it has (%s)", (_, results, size) => {
      renderCard(results);

      expect(screen.getByTestId("short-results-identity")).toHaveAttribute(
        "data-size",
        size,
      );
    });
  });

  describe("given a compass with no words for its poles", () => {
    it("says the name of the axis and the values", () => {
      const { position } = fullShortResults;

      renderCard({
        axes: [],
        matches: [],
        traits: [],
        position: position && { ...position, labels: {} },
      });

      expect(getDescription()).toContain(
        "Gospodarczo: Lewica 68%, Prawica 32%",
      );
    });
  });

  describe("given a quiz with one axis and nothing else", () => {
    it("draws the axis and the branding, and no empty slot", () => {
      const { container } = renderCard(minimalShortResults);

      expect(getSlots(container)).toEqual([
        "short-results-axes",
        "short-results-branding",
      ]);
      expect(getDescription()).toBe(
        "Skrócone wyniki: Test poglądów. Poprawne 73%, Niepoprawne 27%",
      );
    });
  });

  describe("given a knowledge quiz", () => {
    it("draws the score", () => {
      const { container } = renderCard(knowledgeShortResults, "");

      expect(getSlots(container)).toEqual([
        "short-results-identity",
        "short-results-axes",
        "short-results-branding",
      ]);
      expect(getDescription()).toBe(
        "Skrócone wyniki. Znawca Polski, 73% pewności. Poprawne 73%",
      );
    });
  });

  describe("given a result that matches nothing", () => {
    it("says so in place of the name", () => {
      renderCard(unmatchedShortResults);

      expect(screen.getByTestId("short-results-identity")).toHaveTextContent(
        "Brak dopasowania",
      );
      expect(getDescription()).toContain(". Brak dopasowania. ");
    });
  });

  describe("given parties with no value", () => {
    it("names them", () => {
      renderCard(linkedMatchesShortResults);

      expect(getDescription()).toContain(". Partia Ogrodników, Unia Miast. ");
    });
  });

  describe("given long names and a party without a logo", () => {
    it("draws them whole", () => {
      renderCard(longNamesShortResults);

      expect(
        screen.getByText(
          "Komitet Wyborczy Wyborców Mieszkańcy Małych i Średnich Miast",
        ),
      ).toBeInTheDocument();
    });
  });

  describe("given more traits than fit beside the branding", () => {
    it("draws them all, over the branding", () => {
      renderCard(manyTraitsShortResults);

      const traits = screen.getByTestId("short-results-traits");

      expect(traits.children).toHaveLength(5);
      expect(traits.parentElement).toHaveClass("flex-col");
    });
  });
});
