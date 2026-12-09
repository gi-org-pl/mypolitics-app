import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { fn } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { SignInPanel } from "./SignInPanel";

// The card fills its parent: the sign-in page and the dialog give it its
// width. Check it by resizing the viewport. The stories follow the frames of
// the Figma page "Konto i logowanie - widoki (v1)", board 1 (V01-V07). The
// router is there for the links of the card, not for its look.
const meta = {
  title: "Account/SignInPanel",
  component: SignInPanel,
  parameters: {
    viewport: { options: INITIAL_VIEWPORTS },
  },
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
  args: {
    heading: "Zaloguj się",
    description: "Stwórz własny quiz na myPolitics!",
    view: { kind: "choose" },
    termsHref: "/terms",
    privacyHref: "/privacy",
    signUpHref: "/sign-up",
    passwordResetHref: "/password-reset",
    onProviderSelect: fn(),
    onPasswordSubmit: fn(),
    onResend: fn(),
  },
} satisfies Meta<typeof SignInPanel>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WaitingForGoogle: Story = {
  args: { view: { kind: "choose", waitingFor: "google" } },
};

export const SigningIn: Story = {
  args: { view: { kind: "choose", isSigningIn: true } },
};

export const InvalidCredentials: Story = {
  args: { view: { kind: "choose", error: { kind: "invalid-credentials" } } },
};

export const EmailNotVerified: Story = {
  args: {
    view: {
      kind: "choose",
      error: { kind: "email-not-verified", email: "ala.nowak@example.com" },
    },
  },
};

export const LinkResent: Story = {
  args: { view: { kind: "choose", sentTo: "ala.nowak@example.com" } },
};

export const Suspended: Story = {
  args: { view: { kind: "choose", error: { kind: "suspended" } } },
};

export const RateLimited: Story = {
  args: {
    view: {
      kind: "choose",
      error: { kind: "rate-limited", retryAfterSeconds: 700 },
    },
  },
};

export const GoogleFailed: Story = {
  args: {
    view: {
      kind: "choose",
      error: { kind: "provider-failed", provider: "google" },
    },
  },
};

export const CodeExpired: Story = {
  args: { view: { kind: "choose", error: { kind: "mfa-expired" } } },
};

export const WithCloseButton: Story = {
  args: {
    heading: "Najpierw zaloguj się",
    description:
      "Quiz zapiszemy na Twoim koncie. Pierwsze logowanie je zakłada.",
    onClose: fn(),
  },
};
