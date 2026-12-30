import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { fn } from "storybook/test";

import { DEFAULT_ADMIN_QUIZ_FILTERS } from "@/constants/admin-quizzes";
import {
  ADMIN_QUIZ_PROJECTS,
  ADMIN_QUIZ_PROJECTS_WITHOUT_CARDS,
  ADMIN_QUIZ_SENDERS,
} from "@/utils/admin/quiz-list/adminQuizzes.fixtures";
import { toAdminQuizListing } from "@/utils/admin/quiz-list/toAdminQuizListing";

import { AdminQuizTable } from "./AdminQuizTable";

const meta = {
  title: "Admin/AdminQuizList/AdminQuizTable",
  component: AdminQuizTable,
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
  args: {
    rows: toAdminQuizListing(
      ADMIN_QUIZ_PROJECTS,
      { ...DEFAULT_ADMIN_QUIZ_FILTERS, tab: "all" },
      "pl",
    ).rows,
    tab: "all",
    sort: "newest",
    hasCards: true,
    senders: ADMIN_QUIZ_SENDERS,
    onSortChange: fn(),
  },
} satisfies Meta<typeof AdminQuizTable>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Everything: Story = {};

export const ForReviewer: Story = {
  args: {
    rows: toAdminQuizListing(
      ADMIN_QUIZ_PROJECTS_WITHOUT_CARDS,
      DEFAULT_ADMIN_QUIZ_FILTERS,
      "pl",
    ).rows,
    tab: "in-review",
    hasCards: false,
    senders: undefined,
  },
};
