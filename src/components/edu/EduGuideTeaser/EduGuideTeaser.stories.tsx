import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { EDU_SCENARIOS } from "@/constants/edu";
import { PATHS } from "@/constants/paths";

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

export const WithoutFile: Story = {};

export const WithFile: Story = {
  args: {
    guideUrl: "https://assets.mypolitics.pl/mypolitics/edu/poradnik.pdf",
  },
};

export const Phone: Story = {
  args: {
    guideUrl: "https://assets.mypolitics.pl/mypolitics/edu/poradnik.pdf",
  },
  globals: { viewport: { value: "iphone6" } },
};
