import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { getStudyQuizEntry } from "@/utils/vitest/getStudyQuizEntry.fixtures";

import { EduSurveyParticipation } from "./EduSurveyParticipation";

const meta = {
  title: "Edu/EduSurveyParticipation",
  component: EduSurveyParticipation,
  // The card is a link, which needs a router; the decorator adds nothing
  // visible.
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
  parameters: {
    layout: "fullscreen",
    viewport: { options: INITIAL_VIEWPORTS },
  },
  args: {
    quiz: getStudyQuizEntry(),
    status: "ready",
    onRetry: () => undefined,
  },
} satisfies Meta<typeof EduSurveyParticipation>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Phone: Story = {
  globals: { viewport: { value: "iphone6" } },
};

export const Loading: Story = {
  args: { quiz: undefined, status: "loading" },
};

export const Failed: Story = {
  args: { quiz: undefined, status: "failed" },
};
