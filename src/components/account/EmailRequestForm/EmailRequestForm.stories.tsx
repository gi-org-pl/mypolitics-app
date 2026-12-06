import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { fn } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { EmailRequestForm } from "./EmailRequestForm";

// The address form fills its parent. The stories follow the forms of the
// frames V16 and V15/V20 of the Figma page "Konto i logowanie - widoki
// (v1)", board 4. The router is there for the link, not for the look.
const meta = {
  title: "Account/EmailRequestForm",
  component: EmailRequestForm,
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
    submitLabel: "Wyślij link",
    isSubmitting: false,
    backHref: "/sign-in",
    onSubmit: fn(),
  },
} satisfies Meta<typeof EmailRequestForm>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const NewLink: Story = {
  args: { submitLabel: "Wyślij nowy link", backHref: undefined },
};
