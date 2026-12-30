import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { fn } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";
import { getQuizzesWithSpecialTag } from "@/utils/quiz-catalogue/getQuizzesWithSpecialTag";
import { sortQuizzes } from "@/utils/quiz-catalogue/sortQuizzes";
import { QUIZ_CATALOGUE } from "@/utils/vitest/quizCatalogue.fixtures";

import { HomeQuizzes } from "./HomeQuizzes";

// The quizzes of the grid as the home page passes them: the catalogue
// without the hero's quiz and the featured ones.
const ON_TOP = [
  ...getQuizzesWithSpecialTag(QUIZ_CATALOGUE, "hero"),
  ...getQuizzesWithSpecialTag(QUIZ_CATALOGUE, "featured"),
].map((quiz) => quiz.slug);
const REST = sortQuizzes(
  QUIZ_CATALOGUE.filter((quiz) => !ON_TOP.includes(quiz.slug)),
  "recommended",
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
  args: {
    quizzes: REST,
    catalogue: QUIZ_CATALOGUE,
    status: "ready",
    onRetry: fn(),
  },
} satisfies Meta<typeof HomeQuizzes>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithSearch: Story = {
  parameters: { address: "/?q=lata" },
};

export const WithFilter: Story = {
  parameters: { address: "/?result=identity" },
};

export const NothingFound: Story = {
  parameters: { address: "/?q=kompas%20gospodarczy" },
};

export const Loading: Story = {
  args: { quizzes: [], catalogue: [], status: "loading" },
};

export const LoadingPhone: Story = {
  ...Loading,
  globals: { viewport: { value: "iphone6" } },
};

export const Failed: Story = {
  args: { quizzes: [], catalogue: [], status: "failed" },
};

export const Phone: Story = {
  globals: { viewport: { value: "iphone6" } },
};
