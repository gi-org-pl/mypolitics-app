import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { OrientationSwitch } from "./OrientationSwitch";
import { choices } from "./OrientationSwitch.fixtures";

const meta = {
  title: "Results/ResultsComparison/OrientationSwitch",
  component: OrientationSwitch,
  args: {
    choices,
    currentId: "liberal",
    onSwitch: fn(),
    onShowAll: fn(),
  },
} satisfies Meta<typeof OrientationSwitch>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Ideology: Story = {};

// The only orientation of its type: the current one and the picker.
export const AloneOfItsType: Story = {
  args: { currentId: "party" },
};
