import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { DebugBadge } from "./DebugBadge";

const meta = {
  title: "Shared/DebugBadge",
  component: DebugBadge,
  args: { onTurnOff: fn() },
} satisfies Meta<typeof DebugBadge>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
