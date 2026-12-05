import type { Meta, StoryObj } from "@storybook/react-vite";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { QuizLearnMap } from "./QuizLearnMap";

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
  title: "Quiz/QuizLearnMap",
  component: QuizLearnMap,
  parameters: { viewport: { options: INITIAL_VIEWPORTS } },
  args: {
    quadrants: {
      topLeft: { color: "#e54c3c" },
      topRight: { color: "#0092b8" },
      bottomLeft: { color: "#4eb96f" },
      bottomRight: { color: "#945ba4" },
    },
    centreLabel: "Centrowy",
  },
} satisfies Meta<typeof QuizLearnMap>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playing: Story = { args: { isPlaying: true } };

export const LastFrame: Story = { beforeEach: reduceMotion };

export const Phone: Story = {
  beforeEach: reduceMotion,
  globals: { viewport: { value: "iphone6" } },
};
