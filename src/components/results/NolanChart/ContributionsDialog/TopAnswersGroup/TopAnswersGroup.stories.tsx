import type { Meta, StoryObj } from "@storybook/react-vite";

import { RESULT_CONTRIBUTIONS } from "../ContributionsDialog.fixtures";
import { TopAnswersGroup } from "./TopAnswersGroup";

const meta = {
  title: "Results/NolanChart/ContributionsDialog/TopAnswersGroup",
  component: TopAnswersGroup,
  args: {
    axis: "horizontal",
    name: "gospodarczo",
    top: RESULT_CONTRIBUTIONS.horizontal,
  },
} satisfies Meta<typeof TopAnswersGroup>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Horizontal: Story = {};

export const VerticalWithTies: Story = {
  args: {
    axis: "vertical",
    name: "światopoglądowo",
    top: RESULT_CONTRIBUTIONS.vertical,
  },
};
