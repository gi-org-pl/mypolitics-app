import type { Meta, StoryObj } from "@storybook/react-vite";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { createHolidayExample } from "@/utils/vitest/how-it-works/createHolidayExample";

import { TopicScene } from "./TopicScene";

const meta = {
  title: "HowItWorks/TopicScene",
  component: TopicScene,
  args: { ...createHolidayExample(), isOwn: false },
  parameters: {
    layout: "padded",
    viewport: { options: INITIAL_VIEWPORTS },
  },
} satisfies Meta<typeof TopicScene>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Desktop: Story = {};

export const Phone: Story = {
  globals: { viewport: { value: "iphone6" } },
};
