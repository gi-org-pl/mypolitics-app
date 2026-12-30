import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { MemoryRouter } from "react-router";
import { fn, userEvent, within } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { DEFAULT_ADMIN_QUIZ_FILTERS } from "@/constants/admin-quizzes";
import type { AdminQuizProject } from "@/types/admin-quizzes";
import {
  ADMIN_QUIZ_PROJECTS,
  ADMIN_QUIZ_PROJECTS_WITHOUT_CARDS,
  ADMIN_QUIZ_SENDERS,
} from "@/utils/admin/quiz-list/adminQuizzes.fixtures";
import { toAdminQuizListing } from "@/utils/admin/quiz-list/toAdminQuizListing";

import { AdminQuizList } from "./AdminQuizList";
import type { AdminQuizListProps } from "./AdminQuizList.types";

interface ListWithStateProps extends Omit<AdminQuizListProps, "listing"> {
  projects: AdminQuizProject[];
}

// The list keeps no state: the story keeps the filters and narrows the
// fictional quizzes as the page does.
const ListWithState = ({
  projects,
  filters,
  status,
  onChange,
  ...props
}: ListWithStateProps) => {
  const [current, setCurrent] = useState(filters);

  return (
    <AdminQuizList
      {...props}
      status={status}
      listing={
        status === "ready"
          ? toAdminQuizListing(projects, current, "pl")
          : undefined
      }
      filters={current}
      onChange={(change) => {
        setCurrent((previous) => ({ ...previous, page: 1, ...change }));
        onChange(change);
      }}
    />
  );
};

const meta = {
  title: "Admin/AdminQuizList",
  component: ListWithState,
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
  parameters: { viewport: { options: INITIAL_VIEWPORTS } },
  args: {
    projects: ADMIN_QUIZ_PROJECTS,
    status: "ready",
    hasCards: true,
    senders: ADMIN_QUIZ_SENDERS,
    filters: DEFAULT_ADMIN_QUIZ_FILTERS,
    onChange: fn(),
    onRetry: fn(),
  },
} satisfies Meta<typeof ListWithState>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Waiting: Story = {};

export const Everything: Story = {
  args: { filters: { ...DEFAULT_ADMIN_QUIZ_FILTERS, tab: "all" } },
};

export const VersionsOpen: Story = {
  ...Everything,
  play: async ({ canvasElement }) => {
    const [button] = within(canvasElement).getAllByRole("button", {
      name: /^Wersje: /,
    });

    await userEvent.click(button);
  },
};

export const Filtered: Story = {
  args: {
    filters: {
      ...DEFAULT_ADMIN_QUIZ_FILTERS,
      tab: "all",
      topics: ["history", "politics"],
      types: ["COMMUNITY"],
      sort: "title",
    },
  },
};

export const FiltersOnPhone: Story = {
  ...Filtered,
  globals: { viewport: { value: "iphone12", isRotated: false } },
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole("button", { name: /^Filtry/ }),
    );
  },
};

export const ForReviewer: Story = {
  args: {
    projects: ADMIN_QUIZ_PROJECTS_WITHOUT_CARDS,
    hasCards: false,
    senders: undefined,
  },
};

export const NothingFound: Story = {
  args: { filters: { ...DEFAULT_ADMIN_QUIZ_FILTERS, query: "fotosynteza" } },
};

export const NothingWaits: Story = { args: { projects: [] } };

export const Loading: Story = { args: { status: "loading" } };

export const Failed: Story = { args: { status: "failed" } };
