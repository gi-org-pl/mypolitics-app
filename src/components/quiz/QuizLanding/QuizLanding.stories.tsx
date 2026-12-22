import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { fn } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { SurveyLoadStatus } from "@/types/survey";
import { showCatalogueQuizzes } from "@/utils/quiz-list/showCatalogueQuizzes.fixtures";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { QuizLanding } from "./QuizLanding";

const meta = {
  title: "Quiz/QuizLanding",
  component: QuizLanding,
  beforeEach: showCatalogueQuizzes,
  // The links of the page need a router; the decorator adds nothing visible.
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
  args: {
    load: { status: SurveyLoadStatus.Loading },
    slug: "mypolitics",
    onRetry: fn(),
  },
} satisfies Meta<typeof QuizLanding>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Loading: Story = {};

export const LoadError: Story = {
  args: { load: { status: SurveyLoadStatus.Failed } },
};

export const Ready: Story = {
  args: {
    load: {
      status: SurveyLoadStatus.Ready,
      survey: createSurvey({ name: "Quiz Tożsamościowy" }),
    },
  },
};

export const ReadyLongName: Story = {
  args: {
    load: {
      status: SurveyLoadStatus.Ready,
      survey: createSurvey({
        name: "Warszawski Radar Wyborczy - wybory samorządowe 2024",
      }),
    },
  },
};

export const ReadyPhone: Story = {
  ...Ready,
  globals: { viewport: { value: "iphone6" } },
};
