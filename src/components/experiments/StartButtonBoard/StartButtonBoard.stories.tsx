import type { Meta, StoryObj } from "@storybook/react-vite";

import { StartButtonBoard } from "./StartButtonBoard";

// EXPERIMENT. The three concepts side by side, round and long, on a light
// page and on the hero's dark teal. Turn on `isMotionReduced` to see what is
// left under reduced motion; the stop-motion button at the top does the same
// for the whole site.
const meta = {
  title: "Experiments/StartButton/Overview",
  component: StartButtonBoard,
  argTypes: {
    isMotionReduced: {
      control: "boolean",
      description:
        "Shows every button still, as under reduced motion or after the stop-motion button",
    },
  },
  args: { isMotionReduced: false },
} satisfies Meta<typeof StartButtonBoard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const AllConcepts: Story = {};

export const ReducedMotion: Story = { args: { isMotionReduced: true } };
