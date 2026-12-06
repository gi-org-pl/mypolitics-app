import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";

import { QuizStartLink } from "./QuizStartLink";

const meta = {
  title: "Quiz/QuizStartLink",
  component: QuizStartLink,
  // The link needs a router; the decorator adds nothing visible.
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
  args: { start: { type: "survey", slug: "mypolitics" } },
} satisfies Meta<typeof QuizStartLink>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Primary: Story = {};

export const Light: Story = { args: { appearance: "light" } };

export const Bar: Story = { args: { appearance: "bar", isWatched: false } };

export const Legacy: Story = {
  args: {
    start: {
      type: "legacy",
      url: "https://mypolitics.pl/quizzes/wyborczy2023",
    },
  },
};
