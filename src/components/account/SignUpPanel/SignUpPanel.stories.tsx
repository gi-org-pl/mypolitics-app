import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { fn } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { SignUpPanel } from "./SignUpPanel";

// The registration card fills its parent, as the sign-in card does. The
// stories follow the frames V10-V11d of the Figma page "Konto i logowanie -
// widoki (v1)", board 3. Cloudflare's widget needs the build's site key and
// Cloudflare itself, so the stories have none. The router is there for the
// links, not for the look.
const meta = {
  title: "Account/SignUpPanel",
  component: SignUpPanel,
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
    heading: "Załóż konto",
    description: "Stwórz własny quiz na myPolitics!",
    view: { isSubmitting: false, captchaResetKey: 0 },
    termsHref: "/terms",
    privacyHref: "/privacy",
    signInHref: "/sign-in",
    headingLevel: 1,
    onProviderSelect: fn(),
    onSubmit: fn(),
    onCaptchaUnavailable: fn(),
    onCaptchaReady: fn(),
  },
} satisfies Meta<typeof SignUpPanel>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Sending: Story = {
  args: { view: { isSubmitting: true, captchaResetKey: 0 } },
};

export const RefusedFields: Story = {
  args: {
    view: {
      isSubmitting: false,
      captchaResetKey: 0,
      apiIssues: { email: "email-malformed", password: "password-too-short" },
    },
  },
};

export const CaptchaFailed: Story = {
  args: {
    view: {
      isSubmitting: false,
      captchaResetKey: 0,
      error: { kind: "captcha-failed" },
    },
  },
};

export const Unavailable: Story = {
  args: {
    view: {
      isSubmitting: false,
      captchaResetKey: 0,
      error: { kind: "captcha-unavailable" },
    },
  },
};

export const TermsChanged: Story = {
  args: {
    view: {
      isSubmitting: false,
      captchaResetKey: 0,
      error: { kind: "terms-outdated" },
    },
  },
};
