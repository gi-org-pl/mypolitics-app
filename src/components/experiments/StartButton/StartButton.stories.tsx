import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { StartButton } from "./StartButton";

// EXPERIMENT. One button at a time: point at it, focus it with Tab, press
// it. `isMotionReduced` shows the still version; with `surface: dark` pick
// the "Hero" background in the toolbar.
const meta = {
  title: "Experiments/StartButton/Button",
  component: StartButton,
  parameters: {
    backgrounds: {
      options: { hero: { name: "Hero", value: "#003642" } },
    },
  },
  argTypes: {
    concept: {
      control: "inline-radio",
      options: ["bars", "compass", "progress"],
    },
    shape: { control: "inline-radio", options: ["round", "pill"] },
    surface: { control: "inline-radio", options: ["light", "dark"] },
    isMotionReduced: {
      control: "boolean",
      description:
        "Shows the still version, as under reduced motion or after the stop-motion button",
    },
  },
  args: {
    surface: "light",
    isMotionReduced: false,
    onClick: fn(),
  },
} satisfies Meta<typeof StartButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const BarsRound: Story = { args: { concept: "bars", shape: "round" } };

export const BarsPill: Story = { args: { concept: "bars", shape: "pill" } };

export const CompassRound: Story = {
  args: { concept: "compass", shape: "round" },
};

export const CompassPill: Story = {
  args: { concept: "compass", shape: "pill" },
};

export const ProgressRound: Story = {
  args: { concept: "progress", shape: "round" },
};

export const ProgressPill: Story = {
  args: { concept: "progress", shape: "pill" },
};

// The start of the home page hero: the white pill on the dark teal.
export const OnTheHero: Story = {
  args: { concept: "bars", shape: "pill", surface: "dark" },
  globals: { backgrounds: { value: "hero" } },
};

export const Still: Story = {
  args: { concept: "compass", shape: "pill", isMotionReduced: true },
};
