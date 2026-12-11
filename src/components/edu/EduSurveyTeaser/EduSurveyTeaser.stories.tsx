import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { PATHS } from "@/constants/paths";

import { EduSurveyTeaser } from "./EduSurveyTeaser";

const meta = {
  title: "Edu/EduSurveyTeaser",
  component: EduSurveyTeaser,
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
  parameters: { viewport: { options: INITIAL_VIEWPORTS } },
  args: { surveyPath: PATHS.eduSurvey },
} satisfies Meta<typeof EduSurveyTeaser>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Phone: Story = {
  globals: { viewport: { value: "iphone6" } },
};
