import type { Meta, StoryObj } from "@storybook/react-vite";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { getQuizExamples } from "@/utils/quiz-example/getQuizExamples";
import { identityResultQuiz } from "@/utils/result-modules/identityQuizResult.fixtures";
import { moduleQuiz } from "@/utils/result-modules/resolveResult.fixtures";
import { createResultModule } from "@/utils/vitest/results/createResultModule";

import { QuizLearnSection } from "./QuizLearnSection";

// A quiz whose result is one ranking, as Filozoficzny is.
const rankingQuiz = {
  ...moduleQuiz,
  resultModules: [
    createResultModule("ranking", "horizontal_bar", {
      orientationIds: ["liberal", "socialist", "green"],
      copies: { title: "Szkoły filozoficzne" },
    }),
  ],
};

const meta = {
  title: "Quiz/QuizLearnSection",
  component: QuizLearnSection,
  parameters: {
    layout: "fullscreen",
    viewport: { options: INITIAL_VIEWPORTS },
  },
  args: {
    survey: identityResultQuiz,
    example: getQuizExamples(identityResultQuiz, "mypolitics")[0],
  },
} satisfies Meta<typeof QuizLearnSection>;

export default meta;

type Story = StoryObj<typeof meta>;

export const IdentityQuiz: Story = {};

export const RankingOnly: Story = {
  args: {
    survey: rankingQuiz,
    example: getQuizExamples(rankingQuiz, "filozoficzny")[0],
  },
};

export const Phone: Story = {
  globals: { viewport: { value: "iphone6" } },
};

export const RankingOnlyPhone: Story = {
  ...RankingOnly,
  globals: { viewport: { value: "iphone6" } },
};
