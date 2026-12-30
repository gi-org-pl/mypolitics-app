import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { QUIZ_CATALOGUE } from "@/utils/vitest/quizCatalogue.fixtures";

import { QuizGrid } from "./QuizGrid";

const meta = {
  title: "Shared/QuizGrid",
  component: QuizGrid,
  // The cards are links to the quizzes' pages, which need a router; the
  // decorator adds nothing visible.
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
  parameters: {
    viewport: { options: INITIAL_VIEWPORTS },
  },
  args: { quizzes: QUIZ_CATALOGUE.slice(0, 6) },
} satisfies Meta<typeof QuizGrid>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Phone: Story = {
  globals: { viewport: { value: "iphone6" } },
};
