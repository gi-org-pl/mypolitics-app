import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { ModuleSettingsButton } from "./ModuleSettingsButton";

const meta = {
  title: "Editor/ModuleSettingsButton",
  component: ModuleSettingsButton,
  args: { name: "Ranking", isSelected: false, onClick: fn() },
} satisfies Meta<typeof ModuleSettingsButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Closed: Story = {};

export const Open: Story = { args: { isSelected: true } };

// On the grey header of the result.
export const OnTint: Story = { args: { isOnTint: true } };
