import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { SurveyOptionsDialog } from "./SurveyOptionsDialog";

const meta = {
  title: "Survey/SurveyInfo/SurveyOptionsDialog",
  component: SurveyOptionsDialog,
  args: {
    areCheckpointsOn: true,
    onCheckpointsChange: fn(),
    onClose: fn(),
  },
} satisfies Meta<typeof SurveyOptionsDialog>;

export default meta;

type Story = StoryObj<typeof meta>;

export const CheckpointsOn: Story = {};

export const CheckpointsOff: Story = { args: { areCheckpointsOn: false } };
