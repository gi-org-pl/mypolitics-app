import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { QuizEmptyState } from "./QuizEmptyState";

const meta = {
  title: "Shared/QuizEmptyState",
  component: QuizEmptyState,
  parameters: {
    viewport: { options: INITIAL_VIEWPORTS },
  },
  args: { query: "kompas gospodarczy", onClear: fn() },
} satisfies Meta<typeof QuizEmptyState>;

export default meta;

type Story = StoryObj<typeof meta>;

export const WithSearch: Story = {};

export const FiltersOnly: Story = {
  args: { query: "" },
};

export const Phone: Story = {
  globals: { viewport: { value: "iphone6" } },
};
