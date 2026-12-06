import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { fn } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { AuthSessionProvider } from "@/components/shared/AuthSessionProvider/AuthSessionProvider";
import { createOfflineAuthClient } from "@/services/auth/client/createOfflineAuthClient";

import { SignInFlow } from "./SignInFlow";

const meta = {
  title: "Account/SignInFlow",
  component: SignInFlow,
  parameters: {
    viewport: { options: INITIAL_VIEWPORTS },
  },
  args: {
    heading: "Zaloguj się",
    description: "Stwórz własny quiz na myPolitics!",
    returnTo: "/",
    onBusyChange: fn(),
  },
  // Google is a page of the API, so a story shows the card and, after a
  // press, its waiting state.
  render: (args) => (
    <MemoryRouter>
      <AuthSessionProvider client={createOfflineAuthClient()}>
        <SignInFlow {...args} />
      </AuthSessionProvider>
    </MemoryRouter>
  ),
} satisfies Meta<typeof SignInFlow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

// The API sent the person back from Google: the sign-in was stopped there.
export const GoogleCancelled: Story = {
  args: { error: { kind: "cancelled", provider: "google" } },
};

// The API sent a new Google identity back asking for the declarations of a
// new account: the flow opens on the step.
export const SetupAsked: Story = {
  args: { isSetupAsked: true },
};

export const Phone: Story = {
  globals: { viewport: { value: "mobile1" } },
};
