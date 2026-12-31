import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";

import { getLegalDocument } from "@/utils/legal/getLegalDocument";

import { LegalDocument } from "./LegalDocument";
import { LEGAL_DOCUMENT } from "./LegalDocument.fixtures";

const meta: Meta<typeof LegalDocument> = {
  title: "Legal/LegalDocument",
  component: LegalDocument,
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;

type Story = StoryObj<typeof LegalDocument>;

// The documents of the app, from their Markdown files.
export const Terms: Story = {
  args: { kind: "terms", document: getLegalDocument("terms") },
};

export const Privacy: Story = {
  args: { kind: "privacy", document: getLegalDocument("privacy") },
};

// A short document with a part of a section and a published version.
export const Short: Story = {
  args: { kind: "privacy", document: LEGAL_DOCUMENT },
};

export const TermsMobile: Story = {
  ...Terms,
  globals: {
    viewport: { value: "mobile1" },
  },
};

// Its tables are laid out as blocks at this width.
export const PrivacyMobile: Story = {
  ...Privacy,
  globals: {
    viewport: { value: "mobile1" },
  },
};
