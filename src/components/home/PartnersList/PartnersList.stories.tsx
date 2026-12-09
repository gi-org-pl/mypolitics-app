import type { Meta, StoryObj } from "@storybook/react-vite";
import { userEvent, within } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { HOME_PARTNER_SECTIONS } from "@/constants/home";

import { PartnersList } from "./PartnersList";

const meta = {
  title: "Home/PartnersList",
  component: PartnersList,
  parameters: {
    viewport: { options: INITIAL_VIEWPORTS },
  },
  args: { sections: HOME_PARTNER_SECTIONS },
} satisfies Meta<typeof PartnersList>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Collapsed: Story = {};

export const Expanded: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole("button", { name: /Pokaż wszystkie/ }),
    );
  },
};

export const Phone: Story = {
  globals: { viewport: { value: "iphone5" } },
};

export const PhoneExpanded: Story = {
  ...Expanded,
  globals: { viewport: { value: "iphone5" } },
};

export const PartnersOnly: Story = {
  args: { sections: HOME_PARTNER_SECTIONS.slice(0, 1) },
};
