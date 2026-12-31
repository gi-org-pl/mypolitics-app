import type { Meta, StoryObj } from "@storybook/react-vite";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { CountedScene } from "./CountedScene";

const meta = {
  title: "HowItWorks/CountedScene",
  component: CountedScene,
  parameters: {
    layout: "padded",
    viewport: { options: INITIAL_VIEWPORTS },
  },
} satisfies Meta<typeof CountedScene>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Desktop: Story = {};

export const Phone: Story = {
  globals: { viewport: { value: "iphone6" } },
};
