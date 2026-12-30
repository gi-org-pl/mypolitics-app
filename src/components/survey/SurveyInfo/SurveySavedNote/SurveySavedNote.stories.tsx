import type { Meta, StoryObj } from "@storybook/react-vite";

import { SurveySavedNote } from "./SurveySavedNote";

const meta = {
  title: "Survey/SurveyInfo/SurveySavedNote",
  component: SurveySavedNote,
  args: { status: "saved", isFresh: false },
} satisfies Meta<typeof SurveySavedNote>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Waiting: Story = { args: { status: "waiting" } };

export const Saved: Story = {};

export const SavedJustNow: Story = { args: { isFresh: true } };

export const Refused: Story = { args: { status: "failed" } };
