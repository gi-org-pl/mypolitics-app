import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { HomePressToggle } from "./HomePressToggle";

const meta = {
  title: "Home/HomePress/HomePressToggle",
  component: HomePressToggle,
  args: { isExpanded: false, controlsId: "press-list", onToggle: fn() },
} satisfies Meta<typeof HomePressToggle>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Collapsed: Story = {};

export const Expanded: Story = {
  args: { isExpanded: true },
};
