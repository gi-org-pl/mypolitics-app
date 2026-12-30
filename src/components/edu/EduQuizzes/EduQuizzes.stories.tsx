import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { QUIZ_CATALOGUE } from "@/utils/vitest/quizCatalogue.fixtures";

import { EduQuizzes } from "./EduQuizzes";

// The educational quizzes are not published yet: the story draws three
// quizzes of the catalogue in their place.
const meta = {
  title: "Edu/EduQuizzes",
  component: EduQuizzes,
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
  args: {
    heading: "Quizy edukacyjne",
    quizzes: QUIZ_CATALOGUE.slice(5, 8),
    placeholderCount: 3,
  },
} satisfies Meta<typeof EduQuizzes>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Loading: Story = { args: { quizzes: [], isLoading: true } };

export const LoadingPhone: Story = {
  ...Loading,
  globals: { viewport: { value: "iphone6" } },
};
