import type { Meta, StoryObj } from "@storybook/react-vite";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { QuizGridSkeleton } from "./QuizGridSkeleton";

const meta = {
  title: "Shared/QuizGridSkeleton",
  component: QuizGridSkeleton,
  parameters: {
    viewport: { options: INITIAL_VIEWPORTS },
  },
  args: { count: 6 },
} satisfies Meta<typeof QuizGridSkeleton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Desktop: Story = {};

export const Phone: Story = {
  globals: { viewport: { value: "iphone6" } },
};
