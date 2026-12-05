import type { Meta, StoryObj } from "@storybook/react-vite";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { createOrientation } from "@/utils/vitest/createOrientation";

import { QuizLearnComparison } from "./QuizLearnComparison";

// Under reduced motion an illustration rests on its last frame at once.
const reduceMotion = () => {
  const original = window.matchMedia;

  window.matchMedia = (query: string) =>
    ({
      ...original(query),
      matches: query.includes("reduce"),
    }) as MediaQueryList;

  return () => {
    window.matchMedia = original;
  };
};

const meta = {
  title: "Quiz/QuizLearnComparison",
  component: QuizLearnComparison,
  parameters: { viewport: { options: INITIAL_VIEWPORTS } },
  args: {
    people: [
      createOrientation("a", "Ty", { type: "identity", color: "#945BA4" }),
      createOrientation("b", "Znajomy", { type: "identity", color: "#4EB96F" }),
      createOrientation("c", "Znajoma", { type: "identity", color: "#0092B8" }),
    ],
    friend: createOrientation("b", "Znajomy", {
      type: "identity",
      color: "#4EB96F",
    }),
  },
} satisfies Meta<typeof QuizLearnComparison>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playing: Story = { args: { isPlaying: true } };

export const LastFrame: Story = { beforeEach: reduceMotion };

export const Phone: Story = {
  beforeEach: reduceMotion,
  globals: { viewport: { value: "iphone6" } },
};
