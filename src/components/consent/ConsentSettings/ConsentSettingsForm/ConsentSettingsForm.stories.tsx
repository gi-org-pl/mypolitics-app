import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";

import { ConsentProvider } from "@/components/consent/ConsentProvider/ConsentProvider";
import { createMemoryStorage } from "@/utils/storage/createMemoryStorage";

import { ConsentSettingsForm } from "./ConsentSettingsForm";

// The component with a consent of its own, kept in memory: nothing the
// story does is stored in the browser.
const meta: Meta<typeof ConsentSettingsForm> = {
  title: "Consent/ConsentSettingsForm",
  component: ConsentSettingsForm,
  decorators: [
    (Story) => (
      <MemoryRouter>
        <ConsentProvider storage={createMemoryStorage()}>
          <Story />
        </ConsentProvider>
      </MemoryRouter>
    ),
  ],
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;

type Story = StoryObj<typeof ConsentSettingsForm>;

export const Desktop: Story = {};

export const Mobile: Story = {
  globals: {
    viewport: { value: "mobile1" },
  },
};
