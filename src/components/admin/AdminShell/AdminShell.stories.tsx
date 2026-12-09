import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";

import type { AdminTab } from "@/types/admin";

import { AdminShell } from "./AdminShell";

const meta: Meta<typeof AdminShell> = {
  title: "Admin/AdminShell",
  component: AdminShell,
  render: (args) => {
    const [tab, setTab] = useState<AdminTab>(args.tab);

    return <AdminShell {...args} tab={tab} onTabChange={setTab} />;
  },
  args: {
    tab: "quizzes",
    children: <div className="h-40 rounded-2xl bg-gi-ash" />,
  },
};

export default meta;

type Story = StoryObj<typeof AdminShell>;

export const Quizzes: Story = {};

export const Accounts: Story = { args: { tab: "accounts" } };

// A reviewer who is not an admin: the quizzes only, without tabs.
export const Reviewer: Story = { args: { tabs: ["quizzes"] } };
