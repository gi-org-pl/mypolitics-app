import type { Meta, StoryObj } from "@storybook/react-vite";

import { NOTHING_MOVED, RESULT_ARROWS } from "../ContributionsDialog.fixtures";
import { CategoryStops } from "./CategoryStops";

const meta = {
  title: "Results/NolanChart/ContributionsDialog/CategoryStops",
  component: CategoryStops,
  decorators: [
    (Story) => (
      <div className="w-[312px]">
        <Story />
      </div>
    ),
  ],
  args: { arrows: RESULT_ARROWS },
} satisfies Meta<typeof CategoryStops>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Result: Story = {};

export const NothingMoved: Story = {
  args: { arrows: NOTHING_MOVED.arrows },
};
