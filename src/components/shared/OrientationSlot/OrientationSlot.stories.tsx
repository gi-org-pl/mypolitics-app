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
  args: { isCompact: true, isSingle: true },
};

export const PhoneCompactFilled: Story = {
  args: { isCompact: true, isSingle: true, orientations: [investments] },
};

export const CompactRow: Story = {
  args: { isCompact: true, orientations: [investments, committee] },
};

export const StackedAtTheEnd: Story = {
  args: {
    orientations: [committee],
    isStacked: true,
    align: "end",
    targetName: "Góra",
  },
};

export const StackedEmpty: Story = {
  args: { isStacked: true, targetName: "Dół" },
};

export const PhoneCompactStack: Story = {
  args: {
    orientations: [investments, committee],
    isStacked: true,
    isCompact: true,
    targetName: "Dół",
  },
};
