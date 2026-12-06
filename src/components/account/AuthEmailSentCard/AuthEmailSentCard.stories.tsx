import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { fn } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { AuthEmailSentCard } from "./AuthEmailSentCard";

// "Sprawdź e-mail" fills its parent. The stories follow the frames V12 and
// V12b of the Figma page "Konto i logowanie - widoki (v1)", board 3. The
// router is there for the link, not for the look.
const meta = {
  title: "Account/AuthEmailSentCard",
  component: AuthEmailSentCard,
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
    description:
      "Wysłaliśmy link na ala.nowak@example.com. Kliknij go w ciągu 24 godzin, żeby potwierdzić swój adres e-mail.",
    resendLabel: "Wyślij link ponownie",
    isResending: false,
    signInHref: "/sign-in",
    headingLevel: 1,
    onResend: fn(),
  },
} satisfies Meta<typeof AuthEmailSentCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Resent: Story = {
  args: {
    notice: {
      tone: "done",
      title: "Wysłaliśmy nowy link",
      text: "Poprzedni link został dezaktywowany",
    },
  },
};
