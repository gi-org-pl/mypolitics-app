import type { Meta, StoryObj } from "@storybook/react-vite";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { SkeletonOrientationRow } from "./SkeletonOrientationRow";

const meta = {
  title: "Shared/SkeletonOrientationRow",
  component: SkeletonOrientationRow,
  parameters: {
    viewport: { options: INITIAL_VIEWPORTS },
  },
  args: { size: "card" },
  globals: { backgrounds: { value: "dark" } },
} satisfies Meta<typeof SkeletonOrientationRow>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Card: Story = {};

export const Band: Story = { args: { size: "band" } };

export const Hero: Story = { args: { size: "hero" } };
