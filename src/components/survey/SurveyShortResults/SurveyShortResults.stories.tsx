import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import {
  fullShortResults,
  knowledgeShortResults,
  longNamesShortResults,
  shortResultsBackground,
} from "@/utils/short-results/shortResults.fixtures";

import { SurveyShortResults } from "./SurveyShortResults";

// The content of the short results phase, without the frame of the quiz
// around it. The download works here as in the app.
const meta = {
  title: "Survey/SurveyShortResults",
  component: SurveyShortResults,
  parameters: {
    viewport: {
      options: INITIAL_VIEWPORTS,
    },
  },
  args: {
    results: fullShortResults,
    background: shortResultsBackground,
    quizName: "Test poglądów",
    fileName: "mypolitics-test-pogladow.png",
    onRetry: fn(),
    onSeeResults: fn(),
  },
} satisfies Meta<typeof SurveyShortResults>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Ready: Story = {};

export const KnowledgeQuiz: Story = {
  args: { results: knowledgeShortResults, quizName: "Czy znasz Polskę?" },
};

export const LongNames: Story = {
  args: { results: longNamesShortResults },
};

// A quiz of the Youth Fund: the signs are on the card, so in its picture too.
export const YouthFund: Story = {
  args: { tags: ["world", "funding-fm"] },
};

// The result is still being read.
export const Loading: Story = {
  args: { results: undefined },
};

// The result could not be read. The full result stays one press away.
export const Failed: Story = {
  args: { results: undefined, hasFailed: true },
};
