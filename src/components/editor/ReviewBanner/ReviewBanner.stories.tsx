import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { ReviewBanner } from "./ReviewBanner";

const meta = {
  title: "Editor/ReviewBanner",
  component: ReviewBanner,
  args: { status: "in_review" },
  parameters: { viewport: { options: INITIAL_VIEWPORTS } },
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
} satisfies Meta<typeof ReviewBanner>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Waiting: Story = {};

export const WaitingOnAPhone: Story = {
  globals: { viewport: { value: "iphone12" } },
};

export const WaitingInTheModerationPanel: Story = {
  args: {
    moderationPath: "/admin/quizzes/5a0e7c1b-3d2f-4e6a-9b8c-0000000000f1",
  },
};

export const PublishedFromHere: Story = {
  args: {
    status: "approved",
    moderationPath: "/admin/quizzes/1d4c6b8a-0103-4e2f-9a3b-5c7d9e1f2a3b",
  },
};

export const ReviewNote: Story = {
  args: {
    status: "draft",
    note: "Pytanie 2 sugeruje odpowiedź. Przeredaguj je neutralnie i wyślij ponownie.",
  },
};
