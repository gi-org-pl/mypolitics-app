import type { Meta, StoryObj } from "@storybook/react-vite";

import { chooseMotion } from "@/utils/storybook/chooseMotion";

import { HeaderLogo } from "./HeaderLogo";

const meta: Meta<typeof HeaderLogo> = {
  title: "Shared/Header/HeaderLogo",
  component: HeaderLogo,
  argTypes: {
    playId: {
      control: "text",
      description: "A new value plays the animation once",
    },
  },
};

export default meta;

type Story = StoryObj<typeof HeaderLogo>;

// The blue logo, as on every later visit of a view.
export const AtRest: Story = {};

// The animation of a first visit. Change `playId` to play it again.
export const Playing: Story = {
  args: {
    playId: "first-visit",
  },
};

// A first visit under reduced motion: the blue logo, nothing moves.
export const ReducedMotion: Story = {
  args: {
    playId: "first-visit",
  },
  beforeEach: () => chooseMotion(true),
};
