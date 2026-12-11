import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { fn } from "storybook/test";

import type {
  AccountAuditEntry,
  AccountSession,
  AccountSignIn,
  AdminAccount,
  AdminAccountActivityState,
  AdminAccountHistoryState,
} from "@/types/admin";

import { AdminAccountView } from "./AdminAccountView";

// Fictional accounts and quizzes.
const ACCOUNT: AdminAccount = {
  id: "a1",
  email: "ala.nowak@example.com",
  name: "Ala Nowak",
  roles: ["CREATOR", "ADMIN"],
  status: "ACTIVE",
  emailVerified: true,
  mfaEnabled: true,
  createdAt: "2026-03-04",
  lastSignIn: { method: "google", signedInAt: "2026-12-08T07:45:00.000Z" },
};

// What the API records of a sign-in: the way and the moment, no address.
const SIGN_INS: AccountSignIn[] = [
  { method: "google", signedInAt: "2026-12-08T07:45:00.000Z" },
  { method: "password", signedInAt: "2026-12-05T18:20:00.000Z" },
  { method: "google", signedInAt: "2026-12-01T09:30:00.000Z" },
];

// The last session is older than the record of its start.
const SESSIONS: AccountSession[] = [
  {
    id: "s1",
    method: "google",
    startedAt: "2026-12-08T07:45:00.000Z",
    expiresAt: "2027-01-07T07:45:00.000Z",
  },
  {
    id: "s2",
    method: "password",
    startedAt: "2026-12-05T18:20:00.000Z",
    expiresAt: "2027-01-04T18:20:00.000Z",
  },
  { id: "s3", method: "google", expiresAt: "2026-12-20T10:00:00.000Z" },
];

const activity = <Item,>(
  items: Item[],
  totalPages = 1,
): AdminAccountActivityState<Item> => ({
  kind: "ready",
  page: { items, page: 1, totalPages },
});

const NAMES = {
  admin: "Jan Kowalski",
  author: "Piotr Wiśniewski",
};

const TITLES = {
  s1: "Kompas wartości 2026",
  s2: "Jak oszczędzać wodę w mieście?",
  s3: "Budżet obywatelski mojej gminy",
};

const entry = (
  id: string,
  createdAt: string,
  fields: Partial<AccountAuditEntry>,
): AccountAuditEntry => ({
  id,
  actorAccountId: "admin",
  targetAccountId: "a1",
  reason: "",
  createdAt,
  ...fields,
});

const history = (entries: AccountAuditEntry[], totalPages = 1) =>
  ({
    kind: "ready",
    history: { entries, page: 1, totalPages, names: NAMES, titles: TITLES },
  }) satisfies AdminAccountHistoryState;

const SUSPENSION = entry("e1", "2026-12-05T13:03:00.000Z", {
  action: "SUSPENDED",
  reason: "Spam w tytułach quizów, mimo dwóch upomnień.",
});

// One entry of each kind the history knows, and one it does not.
const EVERY_ACTION = [
  SUSPENSION,
  entry("e2", "2026-12-04T09:41:00.000Z", {
    action: "REINSTATED",
    reason: "Wyjaśnione z autorką.",
  }),
  entry("e3", "2026-12-03T16:20:00.000Z", {
    action: "SURVEY_PUBLISHED",
    actorAccountId: "a1",
    targetAccountId: "author",
    surveyId: "s1",
    reason: "Zgodny z zasadami myPolitics.",
  }),
  entry("e4", "2026-12-02T11:05:00.000Z", {
    action: "SURVEY_SENT_BACK_FOR_FIXES",
    actorAccountId: "a1",
    targetAccountId: "author",
    surveyId: "s2",
    reason: "Pytanie 4 sugeruje jedną odpowiedź.",
  }),
  entry("e5", "2026-12-01T08:30:00.000Z", {
    action: "OWNER_ASSIGNED",
    actorAccountId: "a1",
    targetAccountId: "author",
    surveyId: "s3",
    reason: "Autor prosił o przeniesienie quizu.",
  }),
  entry("e6", "2026-11-28T19:12:00.000Z", {
    action: "MFA_RESET",
    reason: "Zgubiony telefon.",
  }),
  entry("e7", "2026-11-20T07:00:00.000Z", {
    action: "ROLES_CHANGED",
    actorAccountId: undefined,
    reason: "Google Workspace groups",
    roles: { previous: ["CREATOR"], next: ["CREATOR", "ADMIN"] },
  }),
  entry("e8", "2026-11-19T07:00:00.000Z", {
    action: undefined,
    reason: "Zmiana, której aplikacja jeszcze nie zna.",
  }),
];

const meta: Meta<typeof AdminAccountView> = {
  title: "Admin/AdminAccountView",
  component: AdminAccountView,
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
  args: {
    state: { kind: "ready", account: ACCOUNT },
    history: history(EVERY_ACTION.slice(2, 6), 3),
    signIns: activity(SIGN_INS),
    sessions: activity(SESSIONS),
    isOwn: false,
    onRetry: fn(),
    onOpen: fn(),
    onHistoryPageChange: fn(),
    onHistoryRetry: fn(),
    onSignInsPageChange: fn(),
    onSignInsRetry: fn(),
    onSessionsPageChange: fn(),
    onSessionsRetry: fn(),
  },
};

export default meta;

type Story = StoryObj<typeof AdminAccountView>;

export const Active: Story = {};

export const Suspended: Story = {
  args: {
    state: {
      kind: "ready",
      account: { ...ACCOUNT, status: "SUSPENDED", mfaEnabled: false },
    },
    history: history([SUSPENSION]),
    suspension: {
      reason: SUSPENSION.reason,
      createdAt: SUSPENSION.createdAt,
    },
    notice: "suspend",
  },
};

export const MorePagesOfActivity: Story = {
  args: { signIns: activity(SIGN_INS, 4), sessions: activity(SESSIONS, 2) },
};

export const NoActivity: Story = {
  args: {
    state: {
      kind: "ready",
      account: { ...ACCOUNT, lastSignIn: undefined },
    },
    signIns: activity([]),
    sessions: activity([]),
  },
};

export const ActivityLoading: Story = {
  args: { signIns: { kind: "loading" }, sessions: { kind: "loading" } },
};

export const ActivityFailed: Story = {
  args: { signIns: { kind: "failed" }, sessions: { kind: "failed" } },
};

export const OwnAccount: Story = { args: { isOwn: true } };

export const EveryHistoryEntry: Story = {
  args: { history: history(EVERY_ACTION) },
};

export const EmptyHistory: Story = {
  args: {
    state: {
      kind: "ready",
      account: {
        ...ACCOUNT,
        name: undefined,
        roles: ["CREATOR"],
        emailVerified: false,
        mfaEnabled: false,
      },
    },
    history: history([]),
  },
};

export const HistoryFailed: Story = { args: { history: { kind: "failed" } } };

export const ChangedMeanwhile: Story = { args: { notice: "conflict" } };

export const Loading: Story = { args: { state: { kind: "loading" } } };

export const Failed: Story = { args: { state: { kind: "failed" } } };

export const NotFound: Story = { args: { state: { kind: "not-found" } } };
