import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { QuizClosingBand } from "./QuizClosingBand";

const meta = {
  title: "Quiz/QuizClosingBand",
  component: QuizClosingBand,
  // The action is a link and needs a router; the decorator adds nothing
  // visible.
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
  parameters: {
    layout: "fullscreen",
    viewport: { options: INITIAL_VIEWPORTS },
  },
  args: {
    slug: "mypolitics",
    colors: ["#945BA4", "#4EB96F", "#0092B8"],
    start: { type: "survey", slug: "mypolitics" },
  },
} satisfies Meta<typeof QuizClosingBand>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Desktop: Story = {};

export const Phone: Story = {
  globals: { viewport: { value: "iphone6" } },
};
