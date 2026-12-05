import type { Meta, StoryObj } from "@storybook/react-vite";

import { getLegalDocument } from "@/utils/legal/getLegalDocument";

import { LegalSummary } from "./LegalSummary";

const meta: Meta<typeof LegalSummary> = {
  title: "Legal/LegalSummary",
  component: LegalSummary,
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;

type Story = StoryObj<typeof LegalSummary>;

const terms = getLegalDocument("terms");
const privacy = getLegalDocument("privacy");

// The summaries of the app, from the front matter of the documents.
export const Terms: Story = {
  args: { items: terms.summary, headings: terms.headings },
};

export const Privacy: Story = {
  args: { items: privacy.summary, headings: privacy.headings },
};

export const PrivacyMobile: Story = {
  ...Privacy,
  globals: {
    viewport: { value: "mobile1" },
  },
};
