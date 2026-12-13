import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { userEvent, within } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { QUIZ_CATALOGUE } from "@/constants/quiz-catalogue";

import { HomeQuizFinder } from "./HomeQuizFinder";

const PHONE = { viewport: { value: "mobile1", isRotated: false } };

const meta = {
  title: "Home/HomeQuizFinder",
  component: HomeQuizFinder,
  // The answers live in the address and the cards are links, which need a
  // router; the decorator adds nothing visible.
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
    catalogue: QUIZ_CATALOGUE,
  },
} satisfies Meta<typeof HomeQuizFinder>;

export default meta;

type Story = StoryObj<typeof meta>;

// Each answer is chosen as a person would, and the next step is awaited: the
// press of an answer plays before the next question comes.
const choose = async (canvasElement: HTMLElement, answers: string[]) => {
  const canvas = within(canvasElement);

  for (const [index, name] of answers.entries()) {
    await userEvent.click(await canvas.findByRole("radio", { name }));
    if (index < answers.length - 1)
      await canvas.findByText(`pytanie ${index + 2} z 3`);
  }
};

// The first question.
export const Desktop: Story = {};

export const Phone: Story = { globals: PHONE };

// The second question, after the topic.
export const SecondQuestion: Story = {
  play: ({ canvasElement }) => choose(canvasElement, ["Historia"]),
};

export const SecondQuestionPhone: Story = { ...SecondQuestion, globals: PHONE };

// The last question.
export const LastQuestion: Story = {
  play: ({ canvasElement }) => choose(canvasElement, ["Historia", "Partie"]),
};

export const LastQuestionPhone: Story = { ...LastQuestion, globals: PHONE };

// Every question answered: the answers as pills and the quizzes found.
export const Found: Story = {
  play: async ({ canvasElement }) => {
    await choose(canvasElement, ["Historia", "Partie", "do 10 min"]);
    await within(canvasElement).findByRole("list", {
      name: "Twoje odpowiedzi",
    });
  },
};

export const FoundPhone: Story = { ...Found, globals: PHONE };
