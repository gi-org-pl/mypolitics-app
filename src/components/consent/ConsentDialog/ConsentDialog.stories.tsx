import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";

import { ConsentProvider } from "@/components/consent/ConsentProvider/ConsentProvider";
import { createMemoryStorage } from "@/utils/storage/createMemoryStorage";

import { ConsentDialog } from "./ConsentDialog";

// The dialog with a consent of its own, kept in memory: nothing the story
// does is stored in the browser. It opens as on a first visit.
const meta: Meta<typeof ConsentDialog> = {
  title: "Consent/ConsentDialog",
  component: ConsentDialog,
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

type Story = StoryObj<typeof ConsentDialog>;

export const Desktop: Story = {};

export const Mobile: Story = {
  globals: {
    viewport: { value: "mobile1" },
  },
};
