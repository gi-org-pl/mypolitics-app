import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { fn } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { SurveyLoadStatus } from "@/types/survey";
import { useArrival } from "@/utils/motion/useArrival.fixtures";
import { showCatalogueQuizzes } from "@/utils/quiz-list/showCatalogueQuizzes.fixtures";
import { showLoadingQuizzes } from "@/utils/quiz-list/showLoadingQuizzes.fixtures";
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
    slug: "qt-2025",
    onRetry: fn(),
  },
} satisfies Meta<typeof QuizLanding>;

export default meta;

type Story = StoryObj<typeof meta>;

// A list of this visit has shown the quiz: its name on its own colour.
export const Loading: Story = {};

export const LoadingPhone: Story = {
  globals: { viewport: { value: "iphone6" } },
};

// The first page of a visit knows nothing of the quiz.
export const LoadingUnknown: Story = {
  beforeEach: showLoadingQuizzes,
};

export const LoadingUnknownPhone: Story = {
  ...LoadingUnknown,
  globals: { viewport: { value: "iphone6" } },
};

// The page of this quiz has a logo in the place of the name.
export const LoadingWithLogo: Story = { args: { slug: "wyborczy-2023" } };

// The quiz comes a moment after the story opens.
export const Arriving: Story = {
  render: (args) => {
    const isLoading = useArrival();

    return (
      <QuizLanding
        {...args}
        load={
          isLoading
            ? { status: SurveyLoadStatus.Loading }
            : {
                status: SurveyLoadStatus.Ready,
                survey: createSurvey({ name: "Quiz Tożsamościowy" }),
              }
        }
      />
    );
  },
};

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
