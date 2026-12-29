import type { Meta, StoryObj } from "@storybook/react-vite";

import { RESULT_CONTRIBUTIONS } from "@/utils/compass/contributions/resolvedContributions.fixtures";
import { TopAnswersGroup } from "./TopAnswersGroup";

const meta = {
  title: "Results/ContributionsScene/TopAnswers/TopAnswersGroup",
  component: TopAnswersGroup,
  args: {
    axis: "horizontal",
    name: "gospodarczo",
    top: RESULT_CONTRIBUTIONS.horizontal,
    arrows: RESULT_CONTRIBUTIONS.arrows,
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
