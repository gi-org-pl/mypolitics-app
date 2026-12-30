import type { Meta, StoryObj } from "@storybook/react-vite";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import {
  fullShortResults,
  identityShortResults,
  knowledgeShortResults,
  linkedMatchesShortResults,
  longNamesShortResults,
  manyAxesShortResults,
  manyTraitsShortResults,
  minimalShortResults,
  noCompassShortResults,
  noMatchesShortResults,
  shortResultsBackground,
  tiedShortResults,
  unmatchedShortResults,
} from "@/utils/short-results/shortResults.fixtures";

import { ShortResultsCard } from "./ShortResultsCard";

// The card at its own size, 600 px wide on every screen: it is a picture. How
// a phone shows it is in Survey/SurveyShortResults.
const meta = {
  title: "Results/ShortResultsCard",
  component: ShortResultsCard,
  parameters: {
    viewport: {
      options: INITIAL_VIEWPORTS,
    },
  },
  args: {
    results: fullShortResults,
    background: shortResultsBackground,
    quizName: "Test poglądów",
  },
} satisfies Meta<typeof ShortResultsCard>;

export default meta;

type Story = StoryObj<typeof meta>;

// Every slot filled.
export const Full: Story = {};

export const NoCompass: Story = {
  args: { results: noCompassShortResults },
};

export const NoMatches: Story = {
  args: { results: noMatchesShortResults },
};

// The parties linked to the identity: they have no value, so no bar.
export const LinkedMatches: Story = {
  args: { results: linkedMatchesShortResults },
};

// The header names nobody: nothing reaches a weak match.
export const NothingMatches: Story = {
  args: { results: unmatchedShortResults },
};

// One axis and nothing else, at the least height of the card.
export const Minimal: Story = {
  args: {
    results: minimalShortResults,
    quizName: "Obrona cywilna w kryzysie",
  },
};

export const KnowledgeQuiz: Story = {
  args: { results: knowledgeShortResults, quizName: "Czy znasz Polskę?" },
};

// Long names everywhere, and a party without a logo.
export const LongNames: Story = {
  args: {
    results: longNamesShortResults,
    quizName:
      "Wielki test poglądów na wybory samorządowe w miastach i gminach 2024",
  },
};

// Nobody leads the first axis.
export const Tie: Story = {
  args: { results: tiedShortResults },
};

// Above six axes: two columns.
export const ManyAxes: Story = {
  args: { results: manyAxesShortResults },
};

// Above three traits: a line of their own.
export const ManyTraits: Story = {
  args: { results: manyTraitsShortResults },
};

export const IdentityOnly: Story = {
  args: { results: identityShortResults },
};

// A quiz that a programme paid for: its signs are the last thing on the card.
export const YouthFund: Story = {
  args: { tags: ["funding-fm"] },
};

export const YouthFundLongNames: Story = {
  args: { ...LongNames.args, tags: ["funding-fm"] },
};

export const YouthFundTie: Story = {
  args: { ...Tie.args, tags: ["funding-fm"] },
};

export const YouthFundNothingMatches: Story = {
  args: { ...NothingMatches.args, tags: ["funding-fm"] },
};

export const YouthFundIdentityOnly: Story = {
  args: { ...IdentityOnly.args, tags: ["funding-fm"] },
};

export const TwoProgrammes: Story = {
  args: { tags: ["funding-fm", "funding-proo"] },
};

// The palettes a quiz may have: a light one, and none at all.
export const LightBackground: Story = {
  args: {
    background: { slug: "filozoficzny", colors: ["#ffe066", "#fff3bf"] },
  },
};

export const WithoutColors: Story = {
  args: { background: { slug: "history", colors: [] } },
};
