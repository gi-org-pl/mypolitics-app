import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { choices } from "../OrientationSwitch.fixtures";
import { SwitchChip } from "./SwitchChip";

const meta = {
  title: "Results/ResultsComparison/OrientationSwitch/SwitchChip",
  component: SwitchChip,
  args: { choice: choices[0], onSwitch: fn() },
} satisfies Meta<typeof SwitchChip>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Other: Story = {};

export const Current: Story = {
  args: { isCurrent: true },
};
