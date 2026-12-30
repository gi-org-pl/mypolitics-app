import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";

import { AdminPills } from "./AdminPills";

const meta: Meta<typeof AdminPills> = {
  title: "Admin/AdminPills",
  component: AdminPills,
  render: (args) => {
    const [value, setValue] = useState(args.value);

    return <AdminPills {...args} value={value} onChange={setValue} />;
  },
  args: {
    label: "Status",
    pills: [
      { value: "in-review", label: "Do sprawdzenia", count: 12 },
      { value: "approved", label: "Opublikowane", count: 1240 },
      { value: "draft", label: "Szkice", count: 0 },
      { value: "closed", label: "Zamknięte" },
      { value: "all", label: "Wszystkie" },
    ],
    value: "in-review",
  },
};

export default meta;

type Story = StoryObj<typeof AdminPills>;

export const Default: Story = {};

// On a phone the row starts scrolled to the chosen pill.
export const LastChosen: Story = { args: { value: "all" } };
