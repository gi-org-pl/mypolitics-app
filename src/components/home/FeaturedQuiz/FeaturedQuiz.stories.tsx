import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";

import { HOME_FEATURED_QUIZ_SLUG } from "@/constants/home";
import { QUIZ_CATALOGUE } from "@/constants/quiz-catalogue";

import { FeaturedQuiz } from "./FeaturedQuiz";

const FEATURED = QUIZ_CATALOGUE.find(
  ({ slug }) => slug === HOME_FEATURED_QUIZ_SLUG,
);

const meta = {
  title: "Home/FeaturedQuiz",
  component: FeaturedQuiz,
  parameters: {
    layout: "fullscreen",
  },
  // The card is a link to the quiz's page, which needs a router.
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
  args: {
    quiz: FEATURED ?? QUIZ_CATALOGUE[0],
  },
} satisfies Meta<typeof FeaturedQuiz>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
