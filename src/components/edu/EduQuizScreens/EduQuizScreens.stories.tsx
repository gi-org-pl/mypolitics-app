import type { Meta, StoryObj } from "@storybook/react-vite";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { EduQuizScreens } from "./EduQuizScreens";

const meta = {
  title: "Edu/EduQuizScreens",
  component: EduQuizScreens,
  parameters: { viewport: { options: INITIAL_VIEWPORTS } },
} satisfies Meta<typeof EduQuizScreens>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Phone: Story = {
  globals: { viewport: { value: "iphone6" } },
};
