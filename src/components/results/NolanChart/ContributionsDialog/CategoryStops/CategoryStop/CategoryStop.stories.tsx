import type { Meta, StoryObj } from "@storybook/react-vite";

import { RESULT_ARROWS } from "../../ContributionsDialog.fixtures";
import { CategoryStop } from "./CategoryStop";

const meta = {
  title: "Results/NolanChart/ContributionsDialog/CategoryStops/CategoryStop",
  component: CategoryStop,
  args: { arrow: RESULT_ARROWS[0] },
} satisfies Meta<typeof CategoryStop>;

export default meta;

type Story = StoryObj<typeof meta>;

export const SeveralQuestions: Story = {};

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
