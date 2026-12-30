import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { INITIAL_VIEWPORTS } from "storybook/viewport";
import { getQuizzesWithSpecialTag } from "@/utils/quiz-catalogue/getQuizzesWithSpecialTag";
import { QUIZ_CATALOGUE } from "@/utils/vitest/quizCatalogue.fixtures";

import { HomeFeatured } from "./HomeFeatured";

const HIGHLIGHTED = getQuizzesWithSpecialTag(QUIZ_CATALOGUE, "featured");

const meta = {
  title: "Home/HomeFeatured",
  component: HomeFeatured,
  // The cards are links, which need a router; the decorator adds nothing
  // visible.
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
  args: { quizzes: HIGHLIGHTED },
} satisfies Meta<typeof HomeFeatured>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Desktop: Story = {};

export const Loading: Story = {
  args: { quizzes: [], isLoading: true },
};

export const LoadingPhone: Story = {
  ...Loading,
  globals: { viewport: { value: "mobile1", isRotated: false } },
};

export const Phone: Story = {
  globals: { viewport: { value: "mobile1", isRotated: false } },
};
