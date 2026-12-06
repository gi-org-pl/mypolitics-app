import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { NewPasswordForm } from "./NewPasswordForm";

// The new-password form fills its parent. The stories follow the frames V18
// and V18b of the Figma page "Konto i logowanie - widoki (v1)", board 4.
const meta = {
  title: "Account/NewPasswordForm",
  component: NewPasswordForm,
  parameters: {
    viewport: { options: INITIAL_VIEWPORTS },
  },
  args: {
    label: "Nowe hasło",
    submitLabel: "Zapisz hasło",
    isSubmitting: false,
    onSubmit: fn(),
  },
} satisfies Meta<typeof NewPasswordForm>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

// A password shorter than the API's 12 characters, sent.
export const TooShort: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByLabelText("Nowe hasło"), "krótkie");
    await userEvent.click(canvas.getByRole("button", { name: "Zapisz hasło" }));
    await expect(canvas.getByText(/co najmniej 12/)).toBeInTheDocument();
  },
};

export const Saving: Story = {
  args: { isSubmitting: true },
};
