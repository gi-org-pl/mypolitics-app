import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { OrientationSlot } from "./OrientationSlot";

const investments = { id: "a", name: "Śmiałe inwestycje", color: "#D9762B" };
const committee = { id: "b", name: "Komitet Zielone Miasto", color: "#3E9B5B" };

const meta = {
  title: "Shared/OrientationSlot",
  component: OrientationSlot,
  args: {
    orientations: [],
    onAdd: fn(),
    onRemove: fn(),
    targetName: "Zgadzam się",
  },
} satisfies Meta<typeof OrientationSlot>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Empty: Story = {};

export const WithPills: Story = {
  args: { orientations: [investments, committee] },
};

export const DropState: Story = {
  args: { orientations: [investments], isDropTarget: true },
};

export const SingleMode: Story = {
  args: { orientations: [investments], isSingle: true },
};

export const PhoneCompactEmpty: Story = {
  args: { isCompact: true },
};

export const PhoneCompactFilled: Story = {
  args: { isCompact: true, orientations: [investments] },
};
