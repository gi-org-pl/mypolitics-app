import type { Meta, StoryObj } from "@storybook/react-vite";

import { SolveCountTiles } from "./SolveCountTiles";

const meta: Meta<typeof SolveCountTiles> = {
  title: "Admin/SolveCountTiles",
  component: SolveCountTiles,
  args: { counts: { total: 12_345_678, month: 348_570, week: 9120, day: 0 } },
};

export default meta;

type Story = StoryObj<typeof SolveCountTiles>;

export const Default: Story = {};

export const WithoutTotal: Story = {
  args: { counts: { month: 348_570, week: 9120, day: 0 } },
};
