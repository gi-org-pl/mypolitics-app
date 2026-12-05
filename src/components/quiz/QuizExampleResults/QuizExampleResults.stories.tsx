import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { identityResultQuiz } from "@/utils/result-modules/identityQuizResult.fixtures";
import { moduleQuiz } from "@/utils/result-modules/resolveResult.fixtures";
import { createResultModule } from "@/utils/vitest/results/createResultModule";

import { QuizExampleResults } from "./QuizExampleResults";

// A quiz whose result is one ranking, as Filozoficzny is.
const rankingQuiz = {
  ...moduleQuiz,
  name: "Filozoficzny",
  resultModules: [
    createResultModule("ranking", "horizontal_bar", {
      orientationIds: ["liberal", "socialist", "green"],
      values: { title: "Szkoły filozoficzne" },
    }),
  ],
};

// A quiz with a header and a ranking of committees, as Wyborczy 2023 is.
const committeeQuiz = {
  ...moduleQuiz,
  name: "Wyborczy 2023",
  resultModules: [
    createResultModule("header", "header", {
      orientationIds: ["liberal", "socialist", "green"],
    }),
    createResultModule("committees", "horizontal_bar", {
      position: 1,
      orientationIds: ["liberal", "socialist", "green"],
      values: { title: "Komitety wyborcze" },
    }),
  ],
};

const meta = {
  title: "Quiz/QuizExampleResults",
  component: QuizExampleResults,
  // The action is a link and needs a router; the decorator adds nothing
  // visible.
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
  parameters: {
    layout: "fullscreen",
    viewport: { options: INITIAL_VIEWPORTS },
  },
  args: { survey: identityResultQuiz, slug: "mypolitics" },
} satisfies Meta<typeof QuizExampleResults>;

export default meta;

type Story = StoryObj<typeof meta>;

export const IdentityQuiz: Story = {};

export const RankingOnly: Story = {
  args: { survey: rankingQuiz, slug: "filozoficzny" },
};

export const WithCommittees: Story = {
  args: { survey: committeeQuiz, slug: "wyborczy-2023" },
};

export const Phone: Story = {
  globals: { viewport: { value: "iphone6" } },
};
