import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { showCatalogueQuizzes } from "@/utils/quiz-list/showCatalogueQuizzes.fixtures";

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
  args: { slug: "prezydencki2025", isOnLightBand: false, colors: [] },
} satisfies Meta<typeof QuizSimilarQuizzes>;

export default meta;

type Story = StoryObj<typeof meta>;

export const OnWhite: Story = {};

export const OnLightBand: Story = { args: { isOnLightBand: true } };

export const Phone: Story = {
  globals: { viewport: { value: "iphone6" } },
};
