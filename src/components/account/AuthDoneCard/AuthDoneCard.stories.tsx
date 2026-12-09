import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { AuthDoneCard } from "./AuthDoneCard";

// The last card of an e-mail link's page fills its parent. The stories
// follow the frames V14 and V19 of the Figma page "Konto i logowanie -
// widoki (v1)", board 4. The router is there for the link, not for the look.
const meta = {
  title: "Account/AuthDoneCard",
  component: AuthDoneCard,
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
    heading: "Witamy na pokładzie!",
    description:
      "Czas zacząć tworzyć quizy! Ale zanim to, zaloguj się e-mailem i hasłem.",
    actionLabel: "Zaloguj się",
    to: "/sign-in",
  },
} satisfies Meta<typeof AuthDoneCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const PasswordChanged: Story = {
  args: {
    heading: "Hasło zmienione",
    description: "Zaloguj się nowym hasłem.",
  },
};
