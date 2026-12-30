import type { Meta, StoryObj } from "@storybook/react-vite";
import { useArgs } from "storybook/preview-api";
import { expect, fn, userEvent, within } from "storybook/test";

import { SurveyDemographics } from "./SurveyDemographics";
import type { SurveyDemographicsProps } from "./SurveyDemographics.types";

const options: SurveyDemographicsProps["options"] = {
  age: [
    { value: "101", label: "15 lat lub mniej" },
    { value: "102", label: "16-17 lat" },
    { value: "103", label: "18-29 lat" },
    { value: "104", label: "30-39 lat" },
    { value: "105", label: "40-49 lat" },
    { value: "106", label: "50-59 lat" },
    { value: "107", label: "60 lat lub więcej" },
  ],
  gender: [
    { value: "male", label: "Mężczyzna" },
    { value: "female", label: "Kobieta" },
    { value: "other", label: "Inna płeć" },
  ],
  residenceAreaSize: [
    { value: "village", label: "Wieś" },
    {
      value: "city_below_50k",
      label: "Miasto poniżej 50 tysięcy mieszkańców",
    },
    {
      value: "city_below_200k",
      label: "Miasto poniżej 200 tysięcy mieszkańców",
    },
    {
      value: "city_below_500k",
      label: "Miasto poniżej 500 tysięcy mieszkańców",
    },
    {
      value: "city_over_500k",
      label: "Miasto powyżej 500 tysięcy mieszkańców",
    },
  ],
  education: [
    { value: "primary", label: "Wykształcenie podstawowe" },
    { value: "basic_vocational", label: "Wykształcenie zasadnicze zawodowe" },
    { value: "secondary", label: "Wykształcenie średnie" },
    { value: "higher", label: "Wykształcenie wyższe" },
  ],
};

const meta = {
  title: "Survey/SurveyDemographics",
  component: SurveyDemographics,
  args: {
    options,
    values: {},
    onChange: fn(),
  },
  render: function Render(args) {
    const [, updateArgs] = useArgs<SurveyDemographicsProps>();

    return (
      <SurveyDemographics
        {...args}
        onChange={(values) => {
          args.onChange(values);
          updateArgs({ values });
        }}
      />
    );
  },
} satisfies Meta<typeof SurveyDemographics>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Filled: Story = {
  args: {
    values: {
      age: "104",
      gender: "female",
      residenceAreaSize: "village",
      education: "higher",
    },
  },
};

export const DialogOpen: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(canvas.getByRole("button", { name: "To znaczy?" }));

    await expect(
      within(canvasElement.ownerDocument.body).getByRole("dialog", {
        name: "Zakres wykorzystania danych",
      }),
    ).toBeVisible();
  },
};

export const PartlyFilled: Story = {
  args: {
    values: {
      age: "103",
      education: "secondary",
    },
  },
};

export const Disabled: Story = {
  args: {
    values: {
      age: "104",
      gender: "male",
    },
    isDisabled: true,
  },
};

export const LongOptionLabel: Story = {
  args: {
    options: {
      ...options,
      gender: [
        ...options.gender,
        {
          value: "undisclosed",
          label: "Wolę nie podawać tej informacji w tym quizie",
        },
      ],
      education: [
        ...options.education,
        {
          value: "postgraduate",
          label:
            "Wykształcenie wyższe ze stopniem naukowym doktora lub doktora habilitowanego nauk społecznych",
        },
      ],
    },
    values: {
      gender: "undisclosed",
      residenceAreaSize: "city_below_200k",
      education: "postgraduate",
    },
  },
};

export const EmptyOptionList: Story = {
  args: {
    options: {
      ...options,
      residenceAreaSize: [],
    },
  },
};

export const UnknownValue: Story = {
  args: {
    values: {
      age: "104",
      gender: "not_on_the_list",
    },
  },
};
