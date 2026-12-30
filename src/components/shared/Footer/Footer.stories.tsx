import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";

import { ConsentProvider } from "@/components/consent/ConsentProvider/ConsentProvider";
import { createMemoryStorage } from "@/utils/storage/createMemoryStorage";
import { chooseMotion } from "@/utils/storybook/chooseMotion";

import { Footer } from "./Footer";
import { LoopingPlace } from "./FooterLegal/FooterMotionButton/FooterMotionButton.fixtures";

const meta: Meta<typeof Footer> = {
  title: "Shared/Footer",
  component: Footer,
  decorators: [
    (Story) => (
      <ConsentProvider storage={createMemoryStorage()}>
        <MemoryRouter>
          <Story />
        </MemoryRouter>
      </ConsentProvider>
    ),
  ],
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;
type Story = StoryObj<typeof Footer>;

export const Desktop: Story = {};

// On a page where something moves by itself: with the stop-motion button.
export const Moving: Story = {
  decorators: [
    (Story) => (
      <>
        <LoopingPlace />
        <Story />
      </>
    ),
  ],
  beforeEach: () => chooseMotion(false),
};

// The same page with the movement off.
export const Stopped: Story = {
  ...Moving,
  beforeEach: () => chooseMotion(true),
};

export const Mobile: Story = {
  globals: {
    viewport: { value: "mobile1" },
  },
};
