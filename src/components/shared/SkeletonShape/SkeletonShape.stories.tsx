import type { Meta, StoryObj } from "@storybook/react-vite";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { SkeletonShape } from "./SkeletonShape";

const meta = {
  title: "Shared/SkeletonShape",
  component: SkeletonShape,
  parameters: {
    viewport: { options: INITIAL_VIEWPORTS },
  },
  args: { tone: "light", className: "size-12 rounded-full" },
} satisfies Meta<typeof SkeletonShape>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Light: Story = {};

export const Dark: Story = {
  args: { tone: "dark" },
  globals: { backgrounds: { value: "dark" } },
};
