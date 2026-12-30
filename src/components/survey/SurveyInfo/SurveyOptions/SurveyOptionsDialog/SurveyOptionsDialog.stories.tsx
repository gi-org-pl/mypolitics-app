import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { SurveyOptionsDialog } from "./SurveyOptionsDialog";

const meta = {
  title: "Survey/SurveyInfo/SurveyOptionsDialog",
  component: SurveyOptionsDialog,
  args: {
    hasCheckpoints: true,
    areCheckpointsOn: true,
    onCheckpointsChange: fn(),
    canSwipe: false,
    onClose: fn(),
  },
} satisfies Meta<typeof SurveyOptionsDialog>;

export default meta;

type Story = StoryObj<typeof meta>;

export const CheckpointsOn: Story = {};

export const CheckpointsOff: Story = { args: { areCheckpointsOn: false } };

export const WithSwiping: Story = { args: { canSwipe: true } };
