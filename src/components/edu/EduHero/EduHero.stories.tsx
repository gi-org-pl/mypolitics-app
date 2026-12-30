import type { Meta, StoryObj } from "@storybook/react-vite";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { QUIZ_CATALOGUE } from "@/utils/vitest/quizCatalogue.fixtures";

import { EduHero } from "./EduHero";

// The educational quizzes are not published yet: the story draws three
// quizzes of the catalogue in their place.
const meta = {
  title: "Edu/EduHero",
  component: EduHero,
  parameters: { viewport: { options: INITIAL_VIEWPORTS } },
  args: { quizzes: QUIZ_CATALOGUE.slice(5, 8), scenarioCount: 4 },
} satisfies Meta<typeof EduHero>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const NoQuizYet: Story = { args: { quizzes: [] } };

export const Phone: Story = {
  globals: { viewport: { value: "iphone6" } },
};

export const Loading: Story = { args: { quizzes: [], isLoading: true } };

export const LoadingPhone: Story = {
  ...Loading,
  globals: { viewport: { value: "iphone6" } },
};
