import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import {
  NOTHING_MOVED,
  RESULT_ARROWS,
} from "@/utils/compass/contributions/resolvedContributions.fixtures";
import { CategoryStops } from "./CategoryStops";

const meta = {
  title: "Results/ContributionsScene/CategoryStops",
  component: CategoryStops,
  args: { arrows: RESULT_ARROWS, leftOutIds: [], onToggle: fn() },
} satisfies Meta<typeof CategoryStops>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Result: Story = {};

export const OneLeftOut: Story = {
  args: { leftOutIds: [RESULT_ARROWS[0].categoryId] },
};

export const NothingMoved: Story = {
  args: { arrows: NOTHING_MOVED.arrows },
};
