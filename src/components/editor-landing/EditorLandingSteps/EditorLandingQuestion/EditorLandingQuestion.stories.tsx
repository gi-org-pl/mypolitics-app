import type { Meta, StoryObj } from "@storybook/react-vite";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { ENERGY_QUIZ } from "@/constants/editor-landing-quizzes";
import { toLandingDraft } from "@/utils/editor-landing/toLandingDraft";

import { EditorLandingQuestion } from "./EditorLandingQuestion";

const meta = {
  title: "EditorLanding/EditorLandingQuestion",
  component: EditorLandingQuestion,
  parameters: { viewport: { options: INITIAL_VIEWPORTS } },
  args: { draft: toLandingDraft(ENERGY_QUIZ), index: 0 },
} satisfies Meta<typeof EditorLandingQuestion>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Phone: Story = {
  globals: { viewport: { value: "iphone6" } },
};
