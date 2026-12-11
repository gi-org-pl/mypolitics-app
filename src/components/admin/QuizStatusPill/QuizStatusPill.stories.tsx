import type { Meta, StoryObj } from "@storybook/react-vite";

import { QuizStatusPill } from "./QuizStatusPill";

const meta: Meta<typeof QuizStatusPill> = {
  title: "Admin/QuizStatusPill",
  component: QuizStatusPill,
};

export default meta;

type Story = StoryObj<typeof QuizStatusPill>;

export const InReview: Story = { args: { status: "READY_FOR_REVIEW" } };

export const Approved: Story = { args: { status: "PUBLISHED" } };

export const Draft: Story = { args: { status: "DRAFT" } };

export const BackForFixes: Story = { args: { status: "BACK_FOR_FIXES" } };

export const Rejected: Story = { args: { status: "REJECTED" } };

export const Removed: Story = { args: { status: "REMOVED" } };

export const Replaced: Story = {
  args: { status: "NEWER_VERSION_PUBLISHED" },
};
