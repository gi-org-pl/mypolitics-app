import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { EDITOR_LANDING_QUIZZES } from "@/constants/editor-landing-quizzes";
import { getLandingQuizzes } from "@/utils/editor-landing/getLandingQuizzes";

import { EditorLandingSteps } from "./EditorLandingSteps";

const meta = {
  title: "EditorLanding/EditorLandingSteps",
  component: EditorLandingSteps,
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
  parameters: { viewport: { options: INITIAL_VIEWPORTS } },
  args: { quiz: getLandingQuizzes(EDITOR_LANDING_QUIZZES.teachers).lead },
} satisfies Meta<typeof EditorLandingSteps>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Teachers: Story = {};

export const Organisations: Story = {
  args: { quiz: getLandingQuizzes(EDITOR_LANDING_QUIZZES.organisations).lead },
};

export const Phone: Story = {
  globals: { viewport: { value: "iphone6" } },
};
