import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { userEvent, within } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { HOME_FIRST_QUESTION } from "@/constants/home";
import { QUIZ_CATALOGUE } from "@/constants/quiz-catalogue";

import { HomeFirstQuestion } from "./HomeFirstQuestion";

const IDENTITY =
  QUIZ_CATALOGUE.find((quiz) => quiz.slug === "mypolitics") ??
  QUIZ_CATALOGUE[0];

const meta = {
  title: "Home/HomeFirstQuestion",
  component: HomeFirstQuestion,
  // The way on is a link, which needs a router; the decorator adds nothing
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
  args: {
    quiz: IDENTITY,
    question: HOME_FIRST_QUESTION,
  },
} satisfies Meta<typeof HomeFirstQuestion>;

export default meta;

type Story = StoryObj<typeof meta>;

// Before the answer.
export const Desktop: Story = {};

export const Phone: Story = {
  globals: { viewport: { value: "mobile1", isRotated: false } },
};

// After an answer, chosen as a person would; the story is ready once the map
// of the result, a chunk of its own, has arrived.
export const Answered: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(
      await canvas.findByRole("radio", { name: "Częściowo za" }),
    );
    await canvas.findByRole("link", { name: "Dalej - pytanie 2" });
    await canvas.findByRole(
      "img",
      { name: "Mapa poglądów z Twoją kropką na środku" },
      { timeout: 10_000 },
    );
  },
};

export const AnsweredPhone: Story = {
  ...Answered,
  globals: { viewport: { value: "mobile1", isRotated: false } },
};
