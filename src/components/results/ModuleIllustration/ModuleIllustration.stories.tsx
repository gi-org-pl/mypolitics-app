import type { Meta, StoryObj } from "@storybook/react-vite";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { ModuleIllustration } from "./ModuleIllustration";

const meta = {
  title: "Results/ModuleIllustration",
  component: ModuleIllustration,
  parameters: {
    viewport: {
      options: INITIAL_VIEWPORTS,
    },
  },
  args: { type: "single_axis" },
} satisfies Meta<typeof ModuleIllustration>;

export default meta;

type Story = StoryObj<typeof meta>;

export const SingleAxis: Story = {};

export const DoubleAxis: Story = { args: { type: "double_axis" } };

export const MultiAxis: Story = { args: { type: "multi_axis" } };

export const HorizontalBar: Story = { args: { type: "horizontal_bar" } };

export const NolanChart: Story = { args: { type: "nolan_chart" } };

export const Archetype: Story = { args: { type: "archetype" } };

export const Traits: Story = { args: { type: "traits" } };
