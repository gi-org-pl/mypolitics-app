import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { INITIAL_VIEWPORTS } from "storybook/viewport";
import { EDU_SCENARIOS } from "@/constants/edu";
import { PATHS } from "@/constants/paths";
import { createMessage } from "@/utils/vitest/createMessage";

import { EduGuideTeaser } from "./EduGuideTeaser";

const meta = {
  title: "Edu/EduGuideTeaser",
  component: EduGuideTeaser,
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
  parameters: { viewport: { options: INITIAL_VIEWPORTS } },
  args: { scenarios: EDU_SCENARIOS.slice(0, 3), guidePath: PATHS.eduGuide },
} satisfies Meta<typeof EduGuideTeaser>;

export default meta;

type Story = StoryObj<typeof meta>;

const GUIDE_FILE = {
  id: "guide",
  name: createMessage("Poradnik"),
  format: "PDF" as const,
  sizeBytes: 22_453_008,
  url: "https://assets.mypolitics.pl/assets/library/edu/guide.pdf",
};

export const WithoutFile: Story = {};

export const WithFile: Story = {
  args: {
    guideFile: GUIDE_FILE,
  },
};

export const Phone: Story = {
  args: {
    guideFile: GUIDE_FILE,
  },
  globals: { viewport: { value: "iphone6" } },
};
