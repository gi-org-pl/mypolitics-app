import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { QuizListPlaceholder } from "./QuizListPlaceholder";

const meta = {
  title: "Shared/QuizListPlaceholder",
  component: QuizListPlaceholder,
  parameters: {
    viewport: { options: INITIAL_VIEWPORTS },
  },
  args: { status: "loading", count: 6, onRetry: fn() },
} satisfies Meta<typeof QuizListPlaceholder>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Loading: Story = {};

export const Failed: Story = { args: { status: "failed" } };

export const FailedPhone: Story = {
  args: { status: "failed" },
  globals: { viewport: { value: "iphone6" } },
};
