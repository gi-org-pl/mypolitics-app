import type { Meta, StoryObj } from "@storybook/react-vite";
import { fireEvent, fn, within } from "storybook/test";

import type { AdminAccount, AdminAccountsOutcome } from "@/types/admin";

import { AdminOwnerDialog } from "./AdminOwnerDialog";

// Fictional accounts.
const account = (
  id: string,
  name: string | undefined,
  email: string,
  emailVerified = true,
): AdminAccount => ({
  id,
  email,
  name,
  roles: ["CREATOR"],
  status: "ACTIVE",
  emailVerified,
  mfaEnabled: false,
  createdAt: "2026-10-12",
});

const FOUND: AdminAccountsOutcome = {
  kind: "listed",
  page: {
    accounts: [
      account("1", "Jan Kowalski", "jan.kowalski@example.com"),
      account("2", "Anna Kowalczyk", "anna.kowalczyk@example.com"),
      account("3", undefined, "kowal.nowe.konto@example.com", false),
    ],
    page: 1,
    pageSize: 8,
    totalCount: 3,
    totalPages: 1,
  },
};

const meta: Meta<typeof AdminOwnerDialog> = {
  title: "Admin/AdminOwnerDialog",
  component: AdminOwnerDialog,
  args: {
    isSending: false,
    onConfirm: fn(),
    onCancel: fn(),
    searchAccounts: () => Promise.resolve(FOUND),
  },
};

export default meta;

type Story = StoryObj<typeof AdminOwnerDialog>;

export const Empty: Story = {};

// "kowal" typed and the first account chosen.
export const Found: Story = {
  play: async ({ canvasElement }) => {
    const page = within(canvasElement.ownerDocument.body);

    fireEvent.change(page.getByRole("searchbox"), {
      target: { value: "kowal" },
    });
    fireEvent.click(
      await page.findByRole(
        "button",
        { name: /Jan Kowalski/ },
        { timeout: 2000 },
      ),
    );
  },
};

export const NobodyFound: Story = {
  args: {
    searchAccounts: () =>
      Promise.resolve({
        kind: "listed",
        page: {
          accounts: [],
          page: 1,
          pageSize: 8,
          totalCount: 0,
          totalPages: 0,
        },
      }),
  },
  play: async ({ canvasElement }) => {
    fireEvent.change(
      within(canvasElement.ownerDocument.body).getByRole("searchbox"),
      { target: { value: "zzz" } },
    );
  },
};
