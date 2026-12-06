import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { AccountSetupForm } from "./AccountSetupForm";

// The step after a first sign-in with Google. It fills its parent; check it
// by resizing the viewport.
// The stories follow the frames "First run" of the Figma page "Logowanie i
// rejestracja - v2" without the name field: the API takes the name from
// Google. The states with messages and waiting are not drawn there.
const meta = {
  title: "Account/AccountSetupForm",
  component: AccountSetupForm,
  parameters: {
    viewport: { options: INITIAL_VIEWPORTS },
  },
  args: {
    provider: "google",
    termsHref: "/terms",
    privacyHref: "/privacy",
    onSubmit: fn(),
    onCancel: fn(),
  },
} satisfies Meta<typeof AccountSetupForm>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Filled: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(canvas.getByRole("checkbox", { name: /16 lat/ }));
    await userEvent.click(canvas.getByRole("checkbox", { name: /Akceptuję/ }));
  },
};

export const Missing: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);

    await userEvent.click(canvas.getByRole("button", { name: "Gotowe" }));

    await expect(args.onSubmit).not.toHaveBeenCalled();
  },
};

export const Waiting: Story = {
  args: { isWaiting: true },
};

export const WithCloseButton: Story = {
  args: { onClose: fn() },
};
