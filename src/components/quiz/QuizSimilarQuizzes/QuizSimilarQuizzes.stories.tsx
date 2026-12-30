import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { showCatalogueQuizzes } from "@/utils/quiz-list/showCatalogueQuizzes.fixtures";
import { showLoadingQuizzes } from "@/utils/quiz-list/showLoadingQuizzes.fixtures";

import { QuizSimilarQuizzes } from "./QuizSimilarQuizzes";

const meta = {
  title: "Quiz/QuizSimilarQuizzes",
  component: QuizSimilarQuizzes,
  beforeEach: showCatalogueQuizzes,
  // The cards open other pages and need a router; the decorator adds
  // nothing visible.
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
  args: { slug: "prezydencki2025", colors: [] },
} satisfies Meta<typeof QuizSimilarQuizzes>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Desktop: Story = {};

export const Phone: Story = {
  globals: { viewport: { value: "iphone6" } },
};

export const Loading: Story = {
  beforeEach: showLoadingQuizzes,
};

export const LoadingPhone: Story = {
  ...Loading,
  globals: { viewport: { value: "iphone6" } },
};
