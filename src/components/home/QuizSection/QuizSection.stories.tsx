import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { fn, userEvent, within } from "storybook/test";

import { QUIZ_CATALOGUE } from "@/constants/quiz-catalogue";

import { QuizSection } from "./QuizSection";

const meta = {
  title: "Home/QuizSection",
  component: QuizSection,
  parameters: {
    layout: "fullscreen",
  },
  // Every card is a link to its quiz, which needs a router.
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
  args: {
    quizzes: QUIZ_CATALOGUE,
    onShowMore: fn(),
    onCreate: fn(),
  },
} satisfies Meta<typeof QuizSection>;

export default meta;

type Story = StoryObj<typeof meta>;

export const AllQuizzes: Story = {};

export const ElectoralQuizzes: Story = {
  play: async ({ canvasElement }) => {
    const tab = within(canvasElement).getByRole("tab", { name: "Wyborcze" });

    await userEvent.click(tab);
    tab.blur();
  },
};

export const SocialQuizzes: Story = {
  play: async ({ canvasElement }) => {
    const tab = within(canvasElement).getByRole("tab", {
      name: "Społecznościowe",
    });

    await userEvent.click(tab);
    tab.blur();
  },
};

export const EmptyTab: Story = {
  args: {
    quizzes: QUIZ_CATALOGUE.filter((quiz) => quiz.category === "electoral"),
  },
  play: SocialQuizzes.play,
};

export const NoQuizzes: Story = {
  args: {
    quizzes: [],
  },
};
