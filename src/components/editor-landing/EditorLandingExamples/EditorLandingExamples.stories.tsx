import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { EDITOR_LANDING_QUIZZES } from "@/constants/editor-landing-quizzes";
import { getLandingQuizzes } from "@/utils/editor-landing/getLandingQuizzes";

import { EditorLandingExamples } from "./EditorLandingExamples";

const { quizzes } = getLandingQuizzes(EDITOR_LANDING_QUIZZES.youthCouncils);

const meta = {
  title: "EditorLanding/EditorLandingExamples",
  component: EditorLandingExamples,
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
  parameters: { viewport: { options: INITIAL_VIEWPORTS } },
  args: {
    heading: "Do czego się przyda",
    quizzes: quizzes.map(({ card }) => card),
  },
} satisfies Meta<typeof EditorLandingExamples>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Phone: Story = {
  globals: { viewport: { value: "iphone6" } },
};
