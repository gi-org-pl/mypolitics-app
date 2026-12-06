import type { Meta, StoryObj } from "@storybook/react-vite";

import { AccountStatusPill } from "./AccountStatusPill";

const meta: Meta<typeof AccountStatusPill> = {
  title: "Admin/AccountStatusPill",
  component: AccountStatusPill,
};

export default meta;

type Story = StoryObj<typeof AccountStatusPill>;

export const Active: Story = { args: { status: "ACTIVE" } };

export const Suspended: Story = { args: { status: "SUSPENDED" } };
