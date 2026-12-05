import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { RemoveButton } from "./RemoveButton";

const meta = {
  title: "Shared/RemoveButton",
  component: RemoveButton,
  args: { name: "angielski", onRemove: fn() },
} satisfies Meta<typeof RemoveButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
