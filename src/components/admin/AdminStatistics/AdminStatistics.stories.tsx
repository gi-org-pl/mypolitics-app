import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { MemoryRouter } from "react-router";
import { fn } from "storybook/test";

import { AdminShell } from "@/components/admin/AdminShell/AdminShell";
import { ADMIN_PANEL_TABS } from "@/constants/admin";
import type {
  AdminStatisticsState,
  StatisticsType,
} from "@/types/admin-statistics";
import {
  ADMIN_QUIZ_PROJECTS,
  ADMIN_QUIZ_PROJECTS_WITHOUT_CARDS,
} from "@/utils/admin/quiz-list/adminQuizzes.fixtures";
import { createDailySolves } from "@/utils/admin/statistics/statistics.fixtures";
import { toAdminStatistics } from "@/utils/admin/statistics/toAdminStatistics";

import { AdminStatistics } from "./AdminStatistics";

const REPORT = createDailySolves(ADMIN_QUIZ_PROJECTS);

const toReady = (
  type: StatisticsType,
  report = REPORT,
): AdminStatisticsState => ({
  kind: "ready",
  statistics: toAdminStatistics(
    report,
    { projects: ADMIN_QUIZ_PROJECTS, hasCards: true },
    type,
  ),
});

const meta: Meta<typeof AdminStatistics> = {
  title: "Admin/AdminStatistics",
  component: AdminStatistics,
  decorators: [
    (Story, { parameters }) => (
      <MemoryRouter>
        <AdminShell
          tab="statistics"
          tabs={parameters.tabs ?? ADMIN_PANEL_TABS.admin}
          onTabChange={fn()}
        >
          <Story />
        </AdminShell>
      </MemoryRouter>
    ),
  ],
  args: {
    state: toReady("all"),
    type: "all",
    onTypeChange: fn(),
    onRetry: fn(),
  },
};

export default meta;

type Story = StoryObj<typeof AdminStatistics>;

// The type can be changed here.
export const Admin: Story = {
  render: (args) => {
    const [type, setType] = useState<StatisticsType>(args.type);

    return (
      <AdminStatistics
        {...args}
        state={toReady(type)}
        type={type}
        onTypeChange={setType}
      />
    );
  },
};

// The API does not tell a reviewer which project is which quiz.
export const Reviewer: Story = {
  parameters: { tabs: ADMIN_PANEL_TABS.reviewer },
  args: {
    state: {
      kind: "ready",
      statistics: toAdminStatistics(
        REPORT,
        { projects: ADMIN_QUIZ_PROJECTS_WITHOUT_CARDS, hasCards: false },
        "all",
      ),
    },
  },
};

export const NoSolvesLately: Story = {
  args: { state: toReady("all", { ...REPORT, series: [] }) },
};

export const Loading: Story = { args: { state: { kind: "loading" } } };

export const Failed: Story = { args: { state: { kind: "failed" } } };
