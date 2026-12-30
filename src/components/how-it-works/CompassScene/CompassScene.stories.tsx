import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { createHolidayExample } from "@/utils/vitest/how-it-works/createHolidayExample";

import { CompassScene } from "./CompassScene";

const meta = {
  title: "HowItWorks/CompassScene",
  component: CompassScene,
  args: { ...createHolidayExample(), isOwn: false, onChange: fn() },
  parameters: {
    layout: "padded",
    viewport: { options: INITIAL_VIEWPORTS },
  },
} satisfies Meta<typeof CompassScene>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Desktop: Story = {};

export const Phone: Story = {
  globals: { viewport: { value: "iphone6" } },
};
