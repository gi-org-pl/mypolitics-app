import type { Meta, StoryObj } from "@storybook/react-vite";

import { QuizStatusPill } from "./QuizStatusPill";

const meta: Meta<typeof QuizStatusPill> = {
  title: "Admin/QuizStatusPill",
  component: QuizStatusPill,
};

export default meta;

type Story = StoryObj<typeof QuizStatusPill>;

export const InReview: Story = { args: { status: "IN_REVIEW" } };

export const Approved: Story = { args: { status: "APPROVED" } };

export const Draft: Story = { args: { status: "DRAFT" } };
