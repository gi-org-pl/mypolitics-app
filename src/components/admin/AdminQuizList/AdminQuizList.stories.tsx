import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { MemoryRouter } from "react-router";
import { fn } from "storybook/test";

import type { AdminQuizFilter, AdminSurveysOutcome } from "@/types/admin";

import { AdminQuizList } from "./AdminQuizList";

// Fictional quizzes.
const LISTED: AdminSurveysOutcome = {
  kind: "listed",
  surveys: [
    {
      id: "1",
      title: "Jak oszczędzać wodę w mieście?",
      status: "READY_FOR_REVIEW",
    },
    {
      id: "2",
      title:
        "Transport publiczny w małych miejscowościach - co jest dla Ciebie najważniejsze?",
      status: "READY_FOR_REVIEW",
    },
    {
      id: "3",
      title: "Budżet obywatelski mojej gminy",
      status: "READY_FOR_REVIEW",
    },
    { id: "4", title: "Kompas wartości 2026", status: "PUBLISHED" },
    { id: "5", title: "Energia i klimat", status: "PUBLISHED" },
    { id: "6", title: "Szkic: samorząd studencki", status: "DRAFT" },
  ],
};

const meta: Meta<typeof AdminQuizList> = {
  title: "Admin/AdminQuizList",
  component: AdminQuizList,
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
  render: (args) => {
    const [filter, setFilter] = useState<AdminQuizFilter>(args.filter);
    const [search, setSearch] = useState(args.search);

    return (
      <AdminQuizList
        {...args}
        filter={filter}
        search={search}
        onFilterChange={setFilter}
        onSearchChange={setSearch}
      />
    );
  },
  args: {
    outcome: LISTED,
    filter: "in-review",
    search: "",
    onRetry: fn(),
  },
};

export default meta;

type Story = StoryObj<typeof AdminQuizList>;

// M10: what waits for a review.
export const InReview: Story = {};

// M10b: the published ones, searched.
export const PublishedSearched: Story = {
  args: { filter: "approved", search: "klimat" },
};

// M11: nothing waits.
export const NothingWaits: Story = {
  args: { outcome: { kind: "listed", surveys: [] } },
};

// M12: the list could not be read.
export const Failed: Story = { args: { outcome: { kind: "failed" } } };

export const Loading: Story = { args: { outcome: undefined } };
