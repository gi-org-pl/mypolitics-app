import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { userEvent, within } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { QUIZ_CATALOGUE } from "@/utils/vitest/quizCatalogue.fixtures";

import { QuizFinder } from "./QuizFinder";

const PHONE = { viewport: { value: "mobile1", isRotated: false } };

const meta = {
  title: "Shared/QuizFinder",
  component: QuizFinder,
  // The answers live in the address and the cards are links, which need a
  // router; the decorator adds nothing visible. A story opens at the address
  // of its `address` parameter, so the finder starts at the step those
  // answers lead to, as a reload or a shared link does.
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
    catalogue: QUIZ_CATALOGUE,
  },
} satisfies Meta<typeof QuizFinder>;

export default meta;

type Story = StoryObj<typeof meta>;

// The first question.
export const Desktop: Story = {};

export const Phone: Story = { globals: PHONE };

// The place of the first question while the quizzes are read.
export const Loading: Story = { args: { catalogue: [], isLoading: true } };

export const LoadingPhone: Story = { ...Loading, globals: PHONE };

// The second question, after the topic.
export const SecondQuestion: Story = {
  parameters: { address: "/?finder=history" },
};

export const SecondQuestionPhone: Story = {
  ...SecondQuestion,
  globals: PHONE,
};

// The last question.
export const LastQuestion: Story = {
  parameters: { address: "/?finder=history.party" },
};

export const LastQuestionPhone: Story = { ...LastQuestion, globals: PHONE };

// Every question answered: the answers as pills and the quizzes found, in
// the finder's own surface.
export const Found: Story = {
  parameters: { address: "/?finder=history.party.short" },
};

export const FoundPhone: Story = { ...Found, globals: PHONE };

// The last answer chosen as a person would: the press of the answer plays,
// then the list appears with the focus on its first quiz.
export const Answering: Story = {
  parameters: { address: "/?finder=history.party" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(
      await canvas.findByRole("radio", { name: "do 10 min" }),
    );
    await canvas.findByRole("list", { name: "Twoje odpowiedzi" });
  },
};
