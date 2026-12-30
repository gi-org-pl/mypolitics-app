import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";

import { ConsentProvider } from "@/components/consent/ConsentProvider/ConsentProvider";
import { createMemoryStorage } from "@/utils/storage/createMemoryStorage";
import { chooseMotion } from "@/utils/storybook/chooseMotion";

import { Footer } from "./Footer";
import { LONG_COLUMNS } from "./Footer.fixtures";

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
  beforeEach: () => chooseMotion(false),
};

export default meta;
type Story = StoryObj<typeof Footer>;

export const Desktop: Story = {};

// The same footer for a person who has stopped the movement.
export const Stopped: Story = {
  beforeEach: () => chooseMotion(true),
};

export const Mobile: Story = {
  globals: {
    viewport: { value: "mobile1" },
  },
};

// More links and longer labels than the site has: a column grows down, labels
// wrap and nothing leaves its column.
export const LongColumns: Story = {
  args: { columns: LONG_COLUMNS },
};
