import type { Meta, StoryObj } from "@storybook/react-vite";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { useDemographicsOptions } from "@/utils/survey/demographics/useDemographicsOptions";
import { COMPLETE_DEMOGRAPHICS } from "@/utils/vitest/survey/completeDemographics";

import { SurveyDemographicsCheck } from "./SurveyDemographicsCheck";

const meta = {
  title: "Survey/SurveyDemographicsCheck",
  component: SurveyDemographicsCheck,
  parameters: {
    viewport: {
      options: INITIAL_VIEWPORTS,
    },
  },
  args: {
    options: { age: [], gender: [], residenceAreaSize: [], education: [] },
    values: COMPLETE_DEMOGRAPHICS,
  },
  // The lists of the app, in the language of the story.
  render: function Render(args) {
    return (
      <SurveyDemographicsCheck {...args} options={useDemographicsOptions()} />
    );
  },
} satisfies Meta<typeof SurveyDemographicsCheck>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
