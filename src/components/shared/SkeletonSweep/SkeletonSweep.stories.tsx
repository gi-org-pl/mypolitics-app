import type { Meta, StoryObj } from "@storybook/react-vite";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { SkeletonSweep } from "./SkeletonSweep";

// The light alone, over the whole canvas; it is still, so not there, under
// reduced motion.
const meta = {
  title: "Shared/SkeletonSweep",
  component: SkeletonSweep,
  parameters: {
    viewport: { options: INITIAL_VIEWPORTS },
  },
  args: { tone: "dark" },
  globals: { backgrounds: { value: "dark" } },
} satisfies Meta<typeof SkeletonSweep>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Dark: Story = {};
