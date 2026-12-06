import type { Meta, StoryObj } from "@storybook/react-vite";
import type { CSSProperties } from "react";

import { AxisPersonDisc } from "./AxisPersonDisc";

const meta = {
  title: "Shared/UniversalAxis/AxisPersonDisc",
  component: AxisPersonDisc,
  args: {
    color: "oklch(76.5% 0.177 163.223)",
    testId: "axis-person-disc",
    style: { "--axis-position": "50%" } as CSSProperties,
  },
} satisfies Meta<typeof AxisPersonDisc>;

export default meta;

type Story = StoryObj<typeof meta>;

export const FirstTint: Story = {};

export const SecondTint: Story = {
  args: { color: "oklch(74.6% 0.16 232.661)" },
};

export const NoTint: Story = {
  args: { color: undefined },
};
