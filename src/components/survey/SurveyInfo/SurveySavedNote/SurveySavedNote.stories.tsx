import type { Meta, StoryObj } from "@storybook/react-vite";

import { SurveySavedNote } from "./SurveySavedNote";

const meta = {
  title: "Survey/SurveyInfo/SurveySavedNote",
  component: SurveySavedNote,
} satisfies Meta<typeof SurveySavedNote>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
