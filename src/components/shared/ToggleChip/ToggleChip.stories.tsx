import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { ToggleChip } from "./ToggleChip";

const meta = {
  title: "Shared/ToggleChip",
  component: ToggleChip,
  args: { label: "Historia", isChosen: false, onClick: fn() },
} satisfies Meta<typeof ToggleChip>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Chosen: Story = { args: { isChosen: true } };

export const WithCount: Story = { args: { count: 2 } };

export const Disabled: Story = { args: { isDisabled: true } };
