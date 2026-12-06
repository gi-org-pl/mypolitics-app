import type { Meta, StoryObj } from "@storybook/react-vite";

import { MOTION_PAUSE_STORAGE_KEY } from "@/constants/motion";

import { MotionPauseButton } from "./MotionPauseButton";

const meta = {
  title: "Shared/MotionPauseButton",
  component: MotionPauseButton,
} satisfies Meta<typeof MotionPauseButton>;

export default meta;

type Story = StoryObj<typeof meta>;

// The movement goes on: the button offers to stop it.
export const Moving: Story = {
  beforeEach: () => {
    window.localStorage.removeItem(MOTION_PAUSE_STORAGE_KEY);
  },
};

// The visitor stopped it: the button offers to start it again.
export const Stopped: Story = {
  beforeEach: () => {
    window.localStorage.setItem(MOTION_PAUSE_STORAGE_KEY, "true");

    return () => window.localStorage.removeItem(MOTION_PAUSE_STORAGE_KEY);
  },
};
