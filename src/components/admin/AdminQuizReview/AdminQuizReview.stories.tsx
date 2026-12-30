import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { fn } from "storybook/test";

import type { AdminQuizState } from "@/types/admin";

import { AdminQuizReview } from "./AdminQuizReview";

// A fictional quiz waiting for its review.
const READY: AdminQuizState = {
  kind: "ready",
  status: "READY_FOR_REVIEW",
  details: {
    isPublic: true,
    slugs: ["oszczedzanie-wody", "woda-w-miescie"],
    survey: {
      id: "quiz-water",
      name: "Jak oszczędzać wodę w mieście?",
      isOfficial: false,
      supportedLanguages: ["pl"],
      categories: [],
      resultModules: [],
      orientations: [],
      axes: [],
      questions: [],
    },
  },
  tags: ["ecology", "local-government"],
};

const meta: Meta<typeof AdminQuizReview> = {
  title: "Admin/AdminQuizReview",
  component: AdminQuizReview,
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
  args: {
    state: READY,
    canAssignOwner: true,
    tags: ["ecology", "local-government"],
    slugs: {
      slugs: ["oszczedzanie-wody", "woda-w-miescie"],
      isSaving: false,
      onChange: fn(async () => true),
    },
    type: {
      type: "COMMUNITY",
      isLocked: false,
      isSaving: false,
      onChange: fn(),
      onSendAgain: fn(),
    },
    onRetry: fn(),
    onOpen: fn(),
    onToggleTag: fn(),
  },
};

export default meta;

type Story = StoryObj<typeof AdminQuizReview>;

export const InReview: Story = {};

// A reviewer who is not an admin: the moves without assigning an author, and
// no type.
export const Reviewer: Story = {
  args: { canAssignOwner: false, type: undefined },
};

export const Approved: Story = {
  args: { state: { ...READY, status: "PUBLISHED" }, notice: "approve" },
};

// An admin sees who the author is, with a link to the account. Fictional.
export const WithAuthor: Story = {
  args: {
    state: { ...READY, status: "PUBLISHED" },
    owner: {
      kind: "account",
      account: {
        id: "7c1e3a5b-0001-4d2f-8a6b-1c3e5a7b9d0f",
        email: "ala.nowak@example.com",
        name: "Ala Nowak",
      },
    },
  },
};

export const WithoutAuthor: Story = {
  args: {
    state: { ...READY, status: "PUBLISHED" },
    owner: { kind: "none" },
    notice: "owner-cleared",
  },
};

export const LinkOnly: Story = {
  args: {
    state: {
      ...READY,
      status: "PUBLISHED",
      details: { ...READY.details, isPublic: false },
    },
  },
};

export const SentBack: Story = {
  args: {
    state: { ...READY, status: "DRAFT", reviewNote: "Popraw pytanie 3." },
    notice: "send-back",
  },
};

// No topic yet: every chip of the dictionary waits to be pressed.
export const WithoutTags: Story = { args: { tags: [] } };

// A tag set in the API by hand, which the dictionary does not know, and a
// save that failed.
export const UnknownTagAndFailedSave: Story = {
  args: { tags: ["ecology", "retencja"], tagsFailure: { kind: "failed" } },
};

// A published quiz that is listed and featured: its special tags are on,
// apart from its topics.
export const WithSpecialTags: Story = {
  args: {
    state: { ...READY, status: "PUBLISHED" },
    tags: ["ecology", "featured", "listing"],
  },
};

// A published quiz a programme paid for: its funding tag is on, in the group
// of the funders.
export const WithFundingTag: Story = {
  args: {
    state: { ...READY, status: "PUBLISHED" },
    tags: ["ecology", "listing", "funding-fm"],
  },
};

// Another published quiz is the hero of the home page: the hero row names it.
export const HeroElsewhere: Story = {
  args: {
    state: { ...READY, status: "PUBLISHED" },
    tags: ["ecology", "listing"],
    heroElsewhere: [
      { id: "quiz-identity", title: "Quiz Tożsamościowy", status: "PUBLISHED" },
    ],
  },
};

// This quiz and another one are both tagged hero: the home page shows one.
export const TwoHeroes: Story = {
  args: {
    state: { ...READY, status: "PUBLISHED" },
    tags: ["ecology", "hero", "listing"],
    heroElsewhere: [
      { id: "quiz-identity", title: "Quiz Tożsamościowy", status: "PUBLISHED" },
    ],
  },
};

// No address yet: the quiz cannot be published until it has one.
export const WithoutSlugs: Story = {
  args: {
    slugs: { slugs: [], isSaving: false, onChange: fn(async () => true) },
  },
};

// A new version without an address of its own gets the one of the published
// version, so it can be published.
export const NewVersion: Story = {
  args: {
    ...WithoutSlugs.args,
    state: { ...READY, takesOverAddress: true },
  },
};

// An address another quiz has: the API refused the save.
export const SlugTaken: Story = {
  args: {
    slugs: {
      slugs: ["oszczedzanie-wody"],
      isSaving: false,
      failure: { kind: "taken", slugs: ["woda"] },
      onChange: fn(async () => false),
    },
  },
};

export const ChangedMeanwhile: Story = {
  args: { notice: "conflict" },
};

export const Loading: Story = { args: { state: { kind: "loading" } } };

export const Failed: Story = { args: { state: { kind: "failed" } } };

export const NotFound: Story = { args: { state: { kind: "not-found" } } };
