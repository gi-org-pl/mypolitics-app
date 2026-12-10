import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { fn } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { LALKA_QUIZ } from "@/constants/editor-landing-quizzes";

import { EditorLandingClosing } from "./EditorLandingClosing";

const meta = {
  title: "EditorLanding/EditorLandingClosing",
  component: EditorLandingClosing,
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
  parameters: { viewport: { options: INITIAL_VIEWPORTS } },
  args: {
    line: "Zrób quiz na następną lekcję",
    slug: LALKA_QUIZ.slug,
    colors: LALKA_QUIZ.orientations.map(({ color }) => color),
    onStart: fn(),
  },
} satisfies Meta<typeof EditorLandingClosing>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Phone: Story = {
  globals: { viewport: { value: "iphone6" } },
};
