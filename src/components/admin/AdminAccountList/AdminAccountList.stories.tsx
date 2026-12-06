import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { MemoryRouter } from "react-router";
import { fn } from "storybook/test";

import type {
  AdminAccount,
  AdminAccountFilters,
  AdminAccountsOutcome,
} from "@/types/admin";

import { AdminAccountList } from "./AdminAccountList";

// Fictional accounts.
const ACCOUNTS: AdminAccount[] = [
  {
    id: "1",
    email: "ala.nowak@example.com",
    name: "Ala Nowak",
    roles: ["CREATOR", "REVIEWER", "ADMIN"],
    status: "ACTIVE",
    emailVerified: true,
    mfaEnabled: true,
    createdAt: "2025-09-14",
  },
  {
    id: "2",
    email: "piotr.wisniewski@example.com",
    name: "Piotr Wiśniewski",
    roles: ["CREATOR", "REVIEWER"],
    status: "ACTIVE",
    emailVerified: true,
    mfaEnabled: false,
    createdAt: "2026-01-22",
  },
  {
    id: "3",
    email: "kasia.zielinska.samorzad.studencki@example.com",
    name: "Katarzyna Zielińska-Wróblewska",
    roles: ["CREATOR"],
    status: "SUSPENDED",
    emailVerified: true,
    mfaEnabled: false,
    createdAt: "2026-04-03",
  },
  {
    id: "4",
    email: "tomek.mazur@example.com",
    roles: ["CREATOR"],
    status: "ACTIVE",
    emailVerified: false,
    mfaEnabled: false,
    createdAt: "2026-12-05",
  },
  {
    id: "5",
    email: "ewa.kaminska@example.com",
    name: "Ewa Kamińska",
    roles: ["CREATOR"],
    status: "ACTIVE",
    emailVerified: true,
    mfaEnabled: true,
    createdAt: "2026-06-30",
  },
];

const listed = (
  accounts: AdminAccount[],
  page = 1,
  totalPages = 1,
): AdminAccountsOutcome => ({
  kind: "listed",
  page: {
    accounts,
    page,
    pageSize: 20,
    totalCount: (totalPages - 1) * 20 + accounts.length,
    totalPages,
  },
});

const meta: Meta<typeof AdminAccountList> = {
  title: "Admin/AdminAccountList",
  component: AdminAccountList,
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
  render: (args) => {
    const [filters, setFilters] = useState<AdminAccountFilters>(args.filters);

    return (
      <AdminAccountList
        {...args}
        filters={filters}
        onSearchChange={(search) =>
          setFilters((current) => ({ ...current, search, page: 1 }))
        }
        onStatusChange={(status) =>
          setFilters((current) => ({ ...current, status, page: 1 }))
        }
        onRoleChange={(role) =>
          setFilters((current) => ({ ...current, role, page: 1 }))
        }
        onPageChange={(page) => setFilters((current) => ({ ...current, page }))}
      />
    );
  },
  args: {
    outcome: listed(ACCOUNTS, 1, 3),
    isUpdating: false,
    filters: { search: "", page: 1 },
    onRetry: fn(),
  },
};

export default meta;

type Story = StoryObj<typeof AdminAccountList>;

// M30: every account, the first of three pages.
export const Accounts: Story = {};

// M30: searched and filtered by status.
export const Filtered: Story = {
  args: {
    outcome: listed([ACCOUNTS[2]]),
    filters: { search: "zielinska", status: "SUSPENDED", page: 1 },
  },
};

// M31: nothing matches.
export const NothingMatches: Story = {
  args: {
    outcome: listed([]),
    filters: { search: "nikt", role: "ADMIN", page: 1 },
  },
};

// M32: the accounts could not be read.
export const Failed: Story = { args: { outcome: { kind: "failed" } } };

export const Loading: Story = { args: { outcome: undefined } };

// The next page is read: the last one stays, faded.
export const Updating: Story = { args: { isUpdating: true } };
