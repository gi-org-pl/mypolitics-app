import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { fn } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import {
  HOME_FEATURED_QUIZ_SLUG,
  HOME_HIGHLIGHTED_QUIZ_SLUGS,
} from "@/constants/home";
import { QUIZ_CATALOGUE } from "@/constants/quiz-catalogue";
import { sortQuizzes } from "@/utils/quiz-catalogue/sortQuizzes";

import { HomeQuizzes } from "./HomeQuizzes";

// The quizzes of the grid as the home page passes them: the catalogue
// without the hero's quiz and the featured ones.
const ON_TOP = [HOME_FEATURED_QUIZ_SLUG, ...HOME_HIGHLIGHTED_QUIZ_SLUGS];
const REST = sortQuizzes(
  QUIZ_CATALOGUE.filter((quiz) => !ON_TOP.includes(quiz.slug)),
  "popular",
);

const meta = {
  title: "Home/HomeQuizzes",
  component: HomeQuizzes,
  // The filters live in the address, which needs a router; a story starts
  // at the address of its parameters. The decorator adds nothing visible.
  decorators: [
    (Story, { parameters }) => (
      <MemoryRouter initialEntries={[parameters.address ?? "/"]}>
        <Story />
      </MemoryRouter>
    ),
  ],
  parameters: {
    viewport: { options: INITIAL_VIEWPORTS },
  },
  args: { quizzes: REST, catalogue: QUIZ_CATALOGUE, onCreate: fn() },
} satisfies Meta<typeof HomeQuizzes>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithSearch: Story = {
  parameters: { address: "/?q=lata" },
};

export const WithFilter: Story = {
  parameters: { address: "/?wynik=identity" },
};

export const NothingFound: Story = {
  parameters: { address: "/?q=kompas%20gospodarczy" },
};

export const Phone: Story = {
  globals: { viewport: { value: "iphone6" } },
};
