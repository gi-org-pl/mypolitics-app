import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { fn } from "storybook/test";

import { AdminAccessGate } from "./AdminAccessGate";

const meta: Meta<typeof AdminAccessGate> = {
  title: "Admin/AdminAccessGate",
  component: AdminAccessGate,
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
  args: {
    signInPath: "/sign-in",
    onGoogleSignIn: fn(),
    onRetry: fn(),
    children: null,
  },
};

export default meta;

type Story = StoryObj<typeof AdminAccessGate>;

// M02: signed in without the admin role.
export const Forbidden: Story = { args: { access: { status: "forbidden" } } };

// M03: an admin signed in with a password.
export const GoogleRequired: Story = {
  args: { access: { status: "google-required" } },
};

export const GoogleWaiting: Story = {
  args: { access: { status: "google-required" }, isGoogleWaiting: true },
};

export const Failed: Story = { args: { access: { status: "failed" } } };
