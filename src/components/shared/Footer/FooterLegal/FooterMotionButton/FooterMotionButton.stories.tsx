import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";

import { chooseMotion } from "@/utils/storybook/chooseMotion";

import { FooterMotionButton } from "./FooterMotionButton";
import { LoopingPlace } from "./FooterMotionButton.fixtures";

const meta = {
  title: "Shared/Footer/FooterMotionButton",
  component: FooterMotionButton,
  decorators: [
    (Story) => (
      <MemoryRouter>
        <div className="text-base leading-4.75 text-gi-primary">
          <LoopingPlace />
          <Story />
        </div>
      </MemoryRouter>
    ),
  ],
} satisfies Meta<typeof FooterMotionButton>;

export default meta;

type Story = StoryObj<typeof meta>;

// Something on the page moves: the button offers to stop it.
export const Moving: Story = { beforeEach: () => chooseMotion(false) };

// Nothing moves, because the person stopped it here or because their browser
// asks for less movement: the button offers to start it.
export const Stopped: Story = { beforeEach: () => chooseMotion(true) };
