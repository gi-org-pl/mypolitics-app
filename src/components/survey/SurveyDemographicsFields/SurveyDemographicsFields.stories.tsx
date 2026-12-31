import type { Meta, StoryObj } from "@storybook/react-vite";
import { useArgs } from "storybook/preview-api";
import { fn } from "storybook/test";

import { useDemographicsOptions } from "@/utils/survey/demographics/useDemographicsOptions";
import { COMPLETE_DEMOGRAPHICS } from "@/utils/vitest/survey/completeDemographics";

import { SurveyDemographicsFields } from "./SurveyDemographicsFields";
import type { SurveyDemographicsFieldsProps } from "./SurveyDemographicsFields.types";

const meta = {
  title: "Survey/SurveyDemographicsFields",
  component: SurveyDemographicsFields,
  args: {
    // The real lists, which need the language, are put in by the render.
    options: { age: [], gender: [], residenceAreaSize: [], education: [] },
    values: {},
    onChange: fn(),
  },
  render: function Render(args) {
    const [, updateArgs] = useArgs<SurveyDemographicsFieldsProps>();
    const options = useDemographicsOptions();

    return (
      <SurveyDemographicsFields
        {...args}
        options={options}
        onChange={(values) => {
          args.onChange(values);
          updateArgs({ values });
        }}
      />
    );
  },
} satisfies Meta<typeof SurveyDemographicsFields>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Filled: Story = {
  args: { values: COMPLETE_DEMOGRAPHICS },
};

export const Disabled: Story = {
  args: { values: COMPLETE_DEMOGRAPHICS, isDisabled: true },
};
