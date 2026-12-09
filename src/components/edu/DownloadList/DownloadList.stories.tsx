import type { Meta, StoryObj } from "@storybook/react-vite";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { EDU_DOWNLOADS, EDU_FILES_URL } from "@/constants/edu";

import { DownloadList } from "./DownloadList";

// No file is uploaded yet: the story gives the section's files example
// addresses and sizes.
const meta = {
  title: "Edu/DownloadList",
  component: DownloadList,
  parameters: {
    layout: "fullscreen",
    viewport: { options: INITIAL_VIEWPORTS },
  },
  args: {
    heading: "Materiały do pobrania",
    files: EDU_DOWNLOADS.slice(0, 6).map((file, index) => ({
      ...file,
      sizeBytes: (index + 1) * 700 * 1024,
      url: `${EDU_FILES_URL}/${file.id}.pdf`,
    })),
  },
} satisfies Meta<typeof DownloadList>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Phone: Story = {
  globals: { viewport: { value: "iphone6" } },
};
