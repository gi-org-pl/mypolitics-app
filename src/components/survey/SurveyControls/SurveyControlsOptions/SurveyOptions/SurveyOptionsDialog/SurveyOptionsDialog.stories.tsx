import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { forgetDemographics } from "@/utils/survey/remembered-demographics/forgetDemographics";
import { rememberDemographics } from "@/utils/survey/remembered-demographics/rememberDemographics";
import { COMPLETE_DEMOGRAPHICS } from "@/utils/vitest/survey/completeDemographics";

import { SurveyOptionsDialog } from "./SurveyOptionsDialog";

const meta = {
  title: "Survey/SurveyControls/SurveyOptionsDialog",
  component: SurveyOptionsDialog,
  args: {
    hasCheckpoints: true,
    canSwipe: false,
    hasDemographics: false,
    areCheckpointsOn: true,
    onCheckpointsChange: fn(),
    isResetDisabled: false,
    onReset: fn(),
    onClose: fn(),
  },
} satisfies Meta<typeof SurveyOptionsDialog>;

export default meta;

const rememberExample = () => {
  rememberDemographics(COMPLETE_DEMOGRAPHICS);

  return forgetDemographics;
};

type Story = StoryObj<typeof meta>;

export const CheckpointsOn: Story = {};

export const CheckpointsOff: Story = { args: { areCheckpointsOn: false } };

export const WithSwiping: Story = { args: { canSwipe: true } };

export const CheckpointsAndDemographics: Story = {
  args: { hasDemographics: true },
  beforeEach: rememberExample,
};

export const AllOptions: Story = {
  args: { canSwipe: true, hasDemographics: true },
  beforeEach: rememberExample,
};

export const DemographicsAlone: Story = {
  args: { hasCheckpoints: false, hasDemographics: true },
  beforeEach: rememberExample,
};

export const ResetOnly: Story = {
  args: { hasCheckpoints: false },
};

export const NothingToReset: Story = {
  args: { hasCheckpoints: false, isResetDisabled: true },
};

export const DemographicsRemoved: Story = {
  args: { hasCheckpoints: false, hasDemographics: true },
};
