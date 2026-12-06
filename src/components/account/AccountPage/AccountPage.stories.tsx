import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { userEvent, within } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { AuthSessionProvider } from "@/components/shared/AuthSessionProvider/AuthSessionProvider";
import { createOfflineAuthClient } from "@/services/auth/client/createOfflineAuthClient";
import type { Account } from "@/types/auth";

import { AccountPage } from "./AccountPage";

// Fictional.
const PASSWORD_ACCOUNT: Account = {
  id: "story",
  email: "ala.nowak@example.com",
  name: "Ala Nowak",
  language: "pl",
  emailVerified: true,
  signedInWith: "password",
  termsUpToDate: true,
  termsAcceptedAt: "2026-10-01",
  mfaEnabled: false,
  roles: ["CREATOR"],
};

const meta = {
  title: "Account/AccountPage",
  component: AccountPage,
  parameters: {
    layout: "fullscreen",
    viewport: { options: INITIAL_VIEWPORTS },
  },
  args: { account: PASSWORD_ACCOUNT, quizzes: { count: 3 } },
  // The page saves through the session's client: here one that reaches no
  // server, so a change ends with the page's message of a failure.
  render: (args) => (
    <MemoryRouter>
      <AuthSessionProvider client={createOfflineAuthClient(args.account)}>
        <AccountPage {...args} />
      </AuthSessionProvider>
    </MemoryRouter>
  ),
} satisfies Meta<typeof AccountPage>;

export default meta;
type Story = StoryObj<typeof meta>;

// V25: an account with an e-mail address and a password.
export const PasswordAccount: Story = {};

// V26: signed in with Google - the address Google vouches for.
export const GoogleAccount: Story = {
  args: {
    account: {
      ...PASSWORD_ACCOUNT,
      email: "ala.nowak@gmail.com",
      signedInWith: "google",
    },
  },
};

// V27: the name edited in its row.
export const NameEdit: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(canvas.getByRole("button", { name: "Zmień imię" }));
    const field = canvas.getByRole("textbox", { name: "Imię w wiadomościach" });
    await userEvent.clear(field);
    await userEvent.type(field, "Alicja");
  },
};

// The name the API's rule refuses, said under the field before sending.
export const NameMissing: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(canvas.getByRole("button", { name: "Zmień imię" }));
    await userEvent.clear(
      canvas.getByRole("textbox", { name: "Imię w wiadomościach" }),
    );
    await userEvent.click(canvas.getByRole("button", { name: "Zapisz" }));
  },
};

// V33: the confirmation of signing out on every device.
export const SignOutEverywhere: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole("button", {
        name: "Wyloguj ze wszystkich urządzeń",
      }),
    );
  },
};

// A build without the editor: no row of the person's quizzes.
export const WithoutEditor: Story = {
  args: { quizzes: undefined },
};

export const Phone: Story = {
  globals: { viewport: { value: "mobile1" } },
};
