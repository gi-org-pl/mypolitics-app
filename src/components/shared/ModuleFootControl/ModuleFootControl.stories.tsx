import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { ModuleFootControl } from "./ModuleFootControl";

const meta = {
  title: "Shared/ModuleFootControl",
  component: ModuleFootControl,
  args: { label: "Pokaż wszystkie", isExpanded: false, onClick: fn() },
} satisfies Meta<typeof ModuleFootControl>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Folded: Story = {};

export const Unfolded: Story = {
  args: { label: "Pokaż mniej", isExpanded: true },
};

export const QuietWithDivider: Story = {
  args: { isQuiet: true, hasDivider: true },
};
