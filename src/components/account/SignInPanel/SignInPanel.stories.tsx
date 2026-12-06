import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { SignInPanel } from "./SignInPanel";

// The card fills its parent: the sign-in page and the dialog give it its
// width. Check it by resizing the viewport. The stories follow the frames of
// the Figma page "Logowanie i rejestracja - v2".
const meta = {
  title: "Account/SignInPanel",
  component: SignInPanel,
  parameters: {
    viewport: { options: INITIAL_VIEWPORTS },
  },
  args: {
    heading: "Zaloguj się lub załóż konto",
    description:
      "Pierwsze logowanie zakłada konto, w którym tworzysz quizy. Quizy rozwiążesz bez logowania.",
    view: { kind: "choose" },
    termsHref: "/terms",
    privacyHref: "/privacy",
    onProviderSelect: fn(),
  },
} satisfies Meta<typeof SignInPanel>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WaitingForGoogle: Story = {
  args: { view: { kind: "choose", waitingFor: "google" } },
};

export const WindowClosed: Story = {
  args: {
    view: {
      kind: "choose",
      error: { kind: "window-closed", provider: "google" },
    },
  },
};

export const ProviderFailed: Story = {
  args: {
    view: {
      kind: "choose",
      error: { kind: "provider-failed", provider: "google" },
    },
  },
};

export const Failed: Story = {
  args: { view: { kind: "choose", error: { kind: "failed" } } },
};

export const WithCloseButton: Story = {
  args: {
    heading: "Najpierw zaloguj się",
    description:
      "Quiz zapiszemy na Twoim koncie. Pierwsze logowanie je zakłada.",
    onClose: fn(),
  },
};
