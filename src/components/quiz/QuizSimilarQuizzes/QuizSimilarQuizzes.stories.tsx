import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { QuizSimilarQuizzes } from "./QuizSimilarQuizzes";

const meta = {
  title: "Quiz/QuizSimilarQuizzes",
  component: QuizSimilarQuizzes,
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
