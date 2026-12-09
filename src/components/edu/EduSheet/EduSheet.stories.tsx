import type { Meta, StoryObj } from "@storybook/react-vite";

import { EduSheet } from "./EduSheet";

const meta = {
  title: "Edu/EduSheet",
  component: EduSheet,
  args: {
    tag: "Szkic treści",
    title: "Karta pracy",
    children: (
      <>
        <p>Wymień siedem państw, z którymi Polska graniczy lądowo.</p>
        <p className="font-bold">
          Zadanie 2. Polska i organizacje międzynarodowe
        </p>
      </>
    ),
  },
} satisfies Meta<typeof EduSheet>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
