import type { Meta, StoryObj } from "@storybook/react-vite";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { EduLessonSteps } from "./EduLessonSteps";

const meta = {
  title: "Edu/EduLessonSteps",
  component: EduLessonSteps,
  parameters: {
    layout: "fullscreen",
    viewport: { options: INITIAL_VIEWPORTS },
  },
} satisfies Meta<typeof EduLessonSteps>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Phone: Story = {
  globals: { viewport: { value: "iphone6" } },
};
