import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { GlossaryContext } from "@/utils/glossary/glossaryContext";

import { AddModuleMenu } from "./AddModuleMenu";

const meta = {
  title: "Editor/AddModuleMenu",
  component: AddModuleMenu,
  // Open as on a phone after "Dodaj moduł": below the computer width the
  // sheet over the dimmed editor, from it the side panel.
  args: {
    hasHeader: false,
    isSheetOpen: true,
    onAdd: fn(),
    onClose: fn(),
  },
  // The glossary of the editor's page; a press on "moduł" shows up in the
  // Actions panel.
  decorators: [
    (Story) => (
      <GlossaryContext value={fn()}>
        <Story />
      </GlossaryContext>
    ),
  ],
} satisfies Meta<typeof AddModuleMenu>;

export default meta;

type Story = StoryObj<typeof meta>;

// A quiz without a header: all eight types can be added.
export const AllTypes: Story = {};

// The quiz has its header: the header stays in the list, dimmed, "Dodany".
export const HeaderAlreadyPresent: Story = { args: { hasHeader: true } };
