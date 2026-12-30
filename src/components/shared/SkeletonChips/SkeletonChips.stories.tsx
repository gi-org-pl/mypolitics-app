import type { Meta, StoryObj } from "@storybook/react-vite";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { SkeletonChips } from "./SkeletonChips";

const meta = {
  title: "Shared/SkeletonChips",
  component: SkeletonChips,
  parameters: {
    viewport: { options: INITIAL_VIEWPORTS },
  },
  args: {
    tone: "light",
    widths: ["w-17", "w-26", "w-24"],
    className: "flex flex-wrap gap-2",
  },
} satisfies Meta<typeof SkeletonChips>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Light: Story = {};

export const Dark: Story = {
  args: { tone: "dark" },
  globals: { backgrounds: { value: "dark" } },
};
