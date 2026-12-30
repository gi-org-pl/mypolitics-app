import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { QuizListLoadError } from "./QuizListLoadError";

const meta = {
  title: "Shared/QuizListLoadError",
  component: QuizListLoadError,
  parameters: {
    viewport: { options: INITIAL_VIEWPORTS },
  },
  args: { onRetry: fn() },
} satisfies Meta<typeof QuizListLoadError>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Phone: Story = {
  globals: { viewport: { value: "iphone6" } },
};
