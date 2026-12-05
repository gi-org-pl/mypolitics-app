import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn, userEvent, within } from "storybook/test";

import { OrientationTypeSelect } from "./OrientationTypeSelect";

// The kind field of the orientation form, 360 px wide as in the form.
const meta = {
  title: "Editor/OrientationTypeSelect",
  component: OrientationTypeSelect,
  args: { value: "organisation", onChange: fn() },
  decorators: [
    (Story) => (
      <div className="max-w-90">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof OrientationTypeSelect>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Closed: Story = {};

export const Open: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole("button", { name: "Typ orientacji" }),
    );
  },
};
