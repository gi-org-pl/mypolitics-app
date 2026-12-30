import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { MemoryRouter } from "react-router";
import { fn } from "storybook/test";

import type {
  AdminQuizFilter,
  ReviewQueueItem,
  ReviewQueueOutcome,
} from "@/types/admin";
import type { QuizTag } from "@/types/quiz-tags";

import { AdminQuizList } from "./AdminQuizList";

// A fictional quiz of the queue.
const quiz = (
  id: string,
  title: string,
  status: ReviewQueueItem["status"],
  tags: string[] = [],
): ReviewQueueItem => ({
  id,
  title,
  status,
  isPublic: true,
  tags,
  slugs: [],
  createdAt: "2026-12-01T10:00:00.000Z",
});

// A fictional page of the queue: what waits for a review.
const WAITING: ReviewQueueOutcome = {
  kind: "listed",
  page: {
    items: [
      quiz("1", "Jak oszczędzać wodę w mieście?", "READY_FOR_REVIEW"),
      quiz(
        "2",
        "Transport publiczny w małych miejscowościach - co jest dla Ciebie najważniejsze?",
        "READY_FOR_REVIEW",
      ),
      quiz("3", "Budżet obywatelski mojej gminy", "READY_FOR_REVIEW"),
    ],
    page: 1,
    pageSize: 100,
    totalCount: 3,
    totalPages: 1,
  },
};

// A fictional page of the published quizzes, the second of four.
const PUBLISHED: ReviewQueueOutcome = {
  kind: "listed",
  page: {
    items: [
      quiz("4", "Kompas wartości 2026", "PUBLISHED"),
      quiz("5", "Energia i klimat", "PUBLISHED"),
      quiz("6", "Klimat w mojej gminie", "PUBLISHED"),
    ],
    page: 2,
    pageSize: 100,
    totalCount: 310,
    totalPages: 4,
  },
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
    const [tag, setTag] = useState<QuizTag | undefined>(args.tag);
    const [search, setSearch] = useState(args.search);

    return (
      <AdminQuizList
        {...args}
        filter={filter}
        tag={tag}
        search={search}
        onFilterChange={setFilter}
        onTagChange={setTag}
        onSearchChange={setSearch}
      />
    );
  },
  args: {
    outcome: WAITING,
    filter: "in-review",
    search: "",
    waitingCount: 3,
    onPageChange: fn(),
    onRetry: fn(),
  },
};

export default meta;

type Story = StoryObj<typeof AdminQuizList>;

// M10: what waits for a review.
export const InReview: Story = {};

// M10b: the published ones, searched.
export const PublishedSearched: Story = {
  args: {
    outcome: { ...PUBLISHED, page: { ...PUBLISHED.page, page: 1 } },
    filter: "approved",
    search: "klimat",
  },
};

// A search the review queue found nothing for.
// Published quizzes with special tags: the hero of the home page, a
// featured one, and the listed ones; their topics are not shown.
export const PublishedWithSpecialTags: Story = {
  args: {
    filter: "approved",
    outcome: {
      kind: "listed",
      page: {
        items: [
          quiz("7", "Quiz Tożsamościowy", "PUBLISHED", [
            "politics",
            "hero",
            "listing",
          ]),
          quiz("8", "Polskie Lata 90.", "PUBLISHED", [
            "history",
            "featured",
            "listing",
          ]),
          quiz("9", "Kompas wartości 2026", "PUBLISHED", [
            "politics",
            "listing",
          ]),
          quiz("10", "Energia i klimat", "PUBLISHED", ["world"]),
        ],
        page: 1,
        pageSize: 100,
        totalCount: 4,
        totalPages: 1,
      },
    },
  },
};

export const SearchWithoutMatch: Story = {
  args: {
    outcome: { ...PUBLISHED, page: { ...PUBLISHED.page, items: [] } },
    filter: "approved",
    search: "wybory",
  },
};

// The second of several pages of the published ones.
export const Paged: Story = {
  args: { outcome: PUBLISHED, filter: "approved" },
};

// The next page is read: the last one stays, faded.
export const Updating: Story = {
  args: { outcome: PUBLISHED, filter: "approved", isUpdating: true },
};

// M11: nothing waits.
export const NothingWaits: Story = {
  args: {
    outcome: {
      kind: "listed",
      page: { items: [], page: 1, pageSize: 100, totalCount: 0, totalPages: 0 },
    },
    waitingCount: 0,
  },
};

// M12: the list could not be read.
export const Failed: Story = {
  args: { outcome: { kind: "failed" }, waitingCount: undefined },
};

export const Loading: Story = {
  args: { outcome: undefined, waitingCount: undefined },
};

// The quizzes of one topic, chosen among the chips.
export const WithTopic: Story = { args: { tag: "politics" } };
