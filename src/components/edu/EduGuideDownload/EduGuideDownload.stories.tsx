import type { Meta, StoryObj } from "@storybook/react-vite";

import { createMessage } from "@/utils/vitest/createMessage";

import { EduGuideDownload } from "./EduGuideDownload";

const meta = {
  title: "Edu/EduGuideDownload",
  component: EduGuideDownload,
  parameters: { backgrounds: { default: "dark" } },
  args: {
    file: {
      id: "guide",
      name: createMessage("Poradnik"),
      format: "PDF",
      sizeBytes: 4.2 * 1024 * 1024,
      url: "https://assets.mypolitics.pl/mypolitics/edu/poradnik.pdf",
    },
  },
} satisfies Meta<typeof EduGuideDownload>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
