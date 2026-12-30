import type { Meta, StoryObj } from "@storybook/react-vite";

import { SOLVE_DAYS } from "@/constants/admin-statistics";
import { ADMIN_QUIZ_PROJECTS } from "@/utils/admin/quiz-list/adminQuizzes.fixtures";
import { createDailySolves } from "@/utils/admin/statistics/statistics.fixtures";
import { sumDailyCounts } from "@/utils/admin/statistics/sumDailyCounts";

import { DailySolvesChart } from "./DailySolvesChart";

const { to, series } = createDailySolves(ADMIN_QUIZ_PROJECTS);

const meta: Meta<typeof DailySolvesChart> = {
  title: "Admin/DailySolvesChart",
  component: DailySolvesChart,
  args: {
    solves: {
      to,
      counts: sumDailyCounts(
        series.map(({ counts }) => counts),
        SOLVE_DAYS,
      ),
    },
  },
};

export default meta;

type Story = StoryObj<typeof DailySolvesChart>;

export const Default: Story = {};

// One day far above the others, beside days with a single solve.
export const OneHighDay: Story = {
  args: {
    solves: {
      to,
      counts: Array.from({ length: SOLVE_DAYS }, (_, day) =>
        day === 60 ? 33_054 : day % 3,
      ),
    },
  },
};

export const NoSolves: Story = {
  args: { solves: { to, counts: Array<number>(SOLVE_DAYS).fill(0) } },
};
