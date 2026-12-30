import type { Meta, StoryObj } from "@storybook/react-vite";

import { MOTION_PAUSE_STORAGE_KEY } from "@/constants/motion";

import { FooterMotionButton } from "./FooterMotionButton";
import { LoopingPlace } from "./FooterMotionButton.fixtures";

// Opens a story with a choice already made, and forgets it afterwards.
const withChoice = (isPaused: boolean) => () => {
  window.localStorage.setItem(MOTION_PAUSE_STORAGE_KEY, String(isPaused));

  return () => window.localStorage.removeItem(MOTION_PAUSE_STORAGE_KEY);
};

const meta = {
  title: "Shared/Footer/FooterMotionButton",
  component: FooterMotionButton,
  decorators: [
    (Story) => (
      <div className="text-base leading-4.75 text-gi-primary">
        <LoopingPlace />
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof FooterMotionButton>;

export default meta;

type Story = StoryObj<typeof meta>;

// Something on the page moves: the button offers to stop it.
export const Moving: Story = { beforeEach: withChoice(false) };

// Nothing moves, because the person stopped it here or because their browser
// asks for less movement: the button offers to start it.
export const Stopped: Story = { beforeEach: withChoice(true) };
