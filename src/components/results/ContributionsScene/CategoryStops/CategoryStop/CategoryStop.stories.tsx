import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { RESULT_ARROWS } from "@/utils/compass/contributions/resolvedContributions.fixtures";
import { CategoryStop } from "./CategoryStop";

const meta = {
  title: "Results/ContributionsScene/CategoryStops/CategoryStop",
  component: CategoryStop,
  args: { arrow: RESULT_ARROWS[0], isOn: true, onToggle: fn() },
} satisfies Meta<typeof CategoryStop>;

export default meta;

type Story = StoryObj<typeof meta>;

export const SeveralQuestions: Story = {};

export const LeftOut: Story = { args: { isOn: false } };

export const OneQuestion: Story = {
  args: {
    arrow: {
      ...RESULT_ARROWS[0],
      firstQuestionNumber: 5,
      lastQuestionNumber: 5,
      vertical: null,
    },
  },
};
