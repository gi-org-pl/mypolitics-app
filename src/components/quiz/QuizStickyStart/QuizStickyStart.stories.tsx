import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { QuizStickyStart } from "./QuizStickyStart";

const meta = {
  title: "Quiz/QuizStickyStart",
  component: QuizStickyStart,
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
  globals: { viewport: { value: "iphone6" } },
  args: { start: { type: "survey", slug: "mypolitics" } },
} satisfies Meta<typeof QuizStickyStart>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Phone: Story = {};
