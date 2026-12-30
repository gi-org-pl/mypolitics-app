import type { Meta, StoryObj } from "@storybook/react-vite";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { SkeletonText } from "./SkeletonText";

const meta = {
  title: "Shared/SkeletonText",
  component: SkeletonText,
  parameters: {
    viewport: { options: INITIAL_VIEWPORTS },
  },
  args: { tone: "light", lines: ["w-full", "w-11/12", "w-1/2"] },
} satisfies Meta<typeof SkeletonText>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Light: Story = {};

export const Dark: Story = {
  args: { tone: "dark" },
  globals: { backgrounds: { value: "dark" } },
};
