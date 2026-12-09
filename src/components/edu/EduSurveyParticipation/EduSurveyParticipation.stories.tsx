import type { Meta, StoryObj } from "@storybook/react-vite";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { EduSurveyParticipation } from "./EduSurveyParticipation";

const meta = {
  title: "Edu/EduSurveyParticipation",
  component: EduSurveyParticipation,
  parameters: {
    layout: "fullscreen",
    viewport: { options: INITIAL_VIEWPORTS },
  },
} satisfies Meta<typeof EduSurveyParticipation>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Phone: Story = {
  globals: { viewport: { value: "iphone6" } },
};
