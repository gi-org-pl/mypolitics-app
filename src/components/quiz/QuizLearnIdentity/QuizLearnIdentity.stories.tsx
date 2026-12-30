import type { Meta, StoryObj } from "@storybook/react-vite";
import { INITIAL_VIEWPORTS } from "storybook/viewport";
import { chooseMotion } from "@/utils/storybook/chooseMotion";
import { createOrientation } from "@/utils/vitest/createOrientation";

import { QuizLearnIdentity } from "./QuizLearnIdentity";

// Under reduced motion an illustration rests on its last frame at once.
const reduceMotion = () => chooseMotion(true);

const meta = {
  title: "Quiz/QuizLearnIdentity",
  component: QuizLearnIdentity,
  parameters: { viewport: { options: INITIAL_VIEWPORTS } },
  args: {
    orientation: createOrientation("cd", "Centrowy demokrata", {
      type: "identity",
      color: "#945BA4",
    }),
    palette: ["#945BA4", "#4EB96F", "#0092B8"],
  },
} satisfies Meta<typeof QuizLearnIdentity>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playing: Story = { args: { isPlaying: true } };

export const LastFrame: Story = { beforeEach: reduceMotion };

export const Phone: Story = {
  beforeEach: reduceMotion,
  globals: { viewport: { value: "iphone6" } },
};
