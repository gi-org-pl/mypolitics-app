import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { fn, userEvent, within } from "storybook/test";

import {
  toReviewedQuiz,
  toReviewedVersions,
} from "@/utils/admin/quizzes/reviewedQuizzes.fixtures";
import { createProjectStatistics } from "@/utils/admin/statistics/statistics.fixtures";

import { AdminQuizReview } from "./AdminQuizReview";
import type { AdminQuizReviewProps } from "./AdminQuizReview.types";

// What the page gives the view for a fictional quiz.
const toArgs = (
  quizId: string,
  authorCount?: number,
): Partial<AdminQuizReviewProps> => {
  const state = toReviewedQuiz(quizId, authorCount);

  return {
    state,
    tags: state.tags,
    slugs: {
      slugs: state.details.slugs,
      isSaving: false,
      onChange: fn(async () => true),
    },
    type: {
      type: state.type,
      isLocked: state.status === "PUBLISHED",
      isSaving: false,
      onChange: fn(),
      onSendAgain: fn(),
    },
  };
};

const meta: Meta<typeof AdminQuizReview> = {
  title: "Admin/AdminQuizReview",
  component: AdminQuizReview,
  decorators: [
    (Story, { parameters }) => (
      <MemoryRouter initialEntries={[parameters.address ?? "/"]}>
        <Story />
      </MemoryRouter>
    ),
  ],
  args: {
    ...toArgs("waiting-3"),
    versions: [],
    owner: {
      kind: "account",
      account: {
        id: "account-2",
        email: "ala.nowak@example.com",
        name: "Alicja Nowak",
      },
    },
    canChangeOwner: true,
    statistics: {
      state: { kind: "ready", statistics: createProjectStatistics(48_213) },
      onRetry: fn(),
    },
    onRetry: fn(),
    onOpen: fn(),
    onToggleTag: fn(),
  },
};

export default meta;

type Story = StoryObj<typeof AdminQuizReview>;

// A quiz without a picture, sent by a person who is also its author.
export const InReview: Story = {};

// Everything at its longest: a title of three lines, several authors, a long
// account and many versions.
export const LongTitleManyAuthorsManyVersions: Story = {
  args: {
    ...toArgs("waiting-2", 5),
    versions: toReviewedVersions(12),
    owner: {
      kind: "account",
      account: {
        id: "account-3",
        email: "aleksander.brzeczyszczykiewicz@transport-publiczny.example.com",
        name: "Aleksander Brzęczyszczykiewicz",
      },
    },
  },
};

// The list of the versions, the live one named; on a phone it is a sheet.
export const VersionsOpen: Story = {
  args: LongTitleManyAuthorsManyVersions.args,
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole("button", { name: /^Wersja 12/ }),
    );
  },
};

// No address yet: the quiz cannot be published until it has one.
export const WithoutAddress: Story = { args: toArgs("waiting-1") };

// A new version without an address of its own gets the one of the published
// version, so it shows it and can be published.
export const NewVersion: Story = {
  args: {
    ...toArgs("waiting-1"),
    state: {
      ...toReviewedQuiz("waiting-1"),
      takenOverAddress: { slugs: ["quiz-przed-zmiana"] },
    },
    versions: toReviewedVersions(2).map((version, index) =>
      index === 0 ? { ...version, id: "waiting-1" } : version,
    ),
  },
};

export const WithoutAuthors: Story = {
  args: { ...toArgs("waiting-3", 0), owner: { kind: "none" } },
};

export const TwoAuthors: Story = { args: toArgs("waiting-3", 2) };

// A reviewer who is not an admin: no type to set, and the account only to
// see.
export const Reviewer: Story = {
  args: { canChangeOwner: false, type: undefined },
};

// The same reviewer when the API does not give them the account.
export const ReviewerWithoutAccount: Story = {
  args: {
    ...Reviewer.args,
    owner: { kind: "unknown", accountId: "account-2" },
  },
};

export const Published: Story = {
  args: { ...toArgs("published-1"), notice: "approve" },
};

export const LinkOnly: Story = { args: toArgs("unlisted-1") };

export const SentBack: Story = {
  args: { ...toArgs("returned-1"), notice: "send-back" },
};

export const Rejected: Story = { args: toArgs("rejected-1") };

export const Removed: Story = { args: toArgs("removed-1") };

export const Replaced: Story = { args: toArgs("replaced-1") };

// A tag set in the API by hand, which the dictionary does not know, and a
// save that failed.
export const UnknownTagAndFailedSave: Story = {
  args: { tags: ["politics", "retencja"], tagsFailure: { kind: "failed" } },
};

// A published quiz a programme paid for: its funding tag is on, in the group
// of the funders.
export const WithFundingTag: Story = {
  args: {
    ...toArgs("published-1"),
    tags: ["history", "listing", "funding-fm"],
  },
};

// A published quiz the survey of a study is not offered in.
export const WithoutResearchProbe: Story = {
  args: {
    ...toArgs("published-1"),
    tags: ["history", "listing", "no-research-probe"],
  },
};

// This quiz and another one are both tagged hero: the home page shows one.
export const TwoHeroes: Story = {
  args: {
    ...toArgs("published-1"),
    tags: ["history", "hero", "listing"],
    heroElsewhere: [
      { id: "quiz-identity", title: "Quiz Tożsamościowy", status: "PUBLISHED" },
    ],
  },
};

// An address another quiz has: the API refused the save.
export const SlugTaken: Story = {
  args: {
    slugs: {
      slugs: ["budzet-obywatelski"],
      isSaving: false,
      failure: { kind: "taken", slugs: ["budzet"] },
      onChange: fn(async () => false),
    },
  },
};

// An example of the results, counted in the browser.
export const Results: Story = {
  args: toArgs("published-1"),
  parameters: { address: "/?view=results" },
};

// The same after another draw.
export const AnotherResult: Story = {
  ...Results,
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole("button", { name: "Losuj wynik" }),
    );
  },
};

const withoutResults = toReviewedQuiz("waiting-1");

export const WithoutResults: Story = {
  ...Results,
  args: {
    ...toArgs("waiting-1"),
    state: {
      ...withoutResults,
      details: {
        ...withoutResults.details,
        survey: { ...withoutResults.details.survey, resultModules: [] },
      },
    },
  },
};

export const ChangedMeanwhile: Story = { args: { notice: "conflict" } };

export const Loading: Story = { args: { state: { kind: "loading" } } };

export const Failed: Story = { args: { state: { kind: "failed" } } };

export const NotFound: Story = { args: { state: { kind: "not-found" } } };

// How much the quiz is solved, all its versions together.
export const Statistics: Story = {
  args: toArgs("published-1"),
  parameters: { address: "/?view=statistics" },
};

// The versions could not all be counted, so nothing is said of all time.
export const StatisticsWithoutTotal: Story = {
  ...Statistics,
  args: {
    ...Statistics.args,
    statistics: {
      state: { kind: "ready", statistics: createProjectStatistics() },
      onRetry: fn(),
    },
  },
};

// A quiz nobody solved yet.
export const StatisticsEmpty: Story = {
  ...Statistics,
  args: {
    ...toArgs("waiting-3"),
    statistics: {
      state: {
        kind: "ready",
        statistics: {
          counts: { total: 0, month: 0, week: 0, day: 0 },
          daily: { to: "2026-12-30T10:00:00.000Z", counts: [0, 0, 0] },
        },
      },
      onRetry: fn(),
    },
  },
};

export const StatisticsLoading: Story = {
  ...Statistics,
  args: {
    ...Statistics.args,
    statistics: { state: { kind: "loading" }, onRetry: fn() },
  },
};

export const StatisticsFailed: Story = {
  ...Statistics,
  args: {
    ...Statistics.args,
    statistics: { state: { kind: "failed" }, onRetry: fn() },
  },
};
