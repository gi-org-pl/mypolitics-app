import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { userEvent, within } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { GlossaryButton } from "@/components/shared/GlossaryButton/GlossaryButton";
import { GlossaryTerm } from "@/components/shared/GlossaryTerm/GlossaryTerm";

import { GlossaryProvider } from "./GlossaryProvider";

// The glossary as the editor meets it: the header's "Słowniczek" and a term
// in a panel title. The stories that show the drawer open it with a press.
// On a phone viewport the drawer is the full page.
const Scene = () => (
  <div className="flex flex-col items-start gap-6 text-base leading-5">
    <GlossaryButton />
    <div className="flex items-center gap-2">
      <GlossaryTerm entryId="orientation">Orientacje</GlossaryTerm>
      <span className="text-gi-primary/50">20</span>
    </div>
  </div>
);

const meta = {
  title: "Shared/Glossary",
  component: GlossaryProvider,
  args: { sampleQuizHref: "/", children: <Scene /> },
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
  parameters: { viewport: { options: INITIAL_VIEWPORTS } },
} satisfies Meta<typeof GlossaryProvider>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Term: Story = {};

export const DrawerOnAnEntry: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole("button", { name: "Orientacje" }),
    );
  },
};

export const DrawerWithSearch: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole("button", { name: /Słowniczek/ }),
    );
    await userEvent.type(within(document.body).getByRole("searchbox"), "oś");
  },
};

export const PhonePage: Story = {
  globals: { viewport: { value: "iphone12", isRotated: false } },
  play: DrawerOnAnEntry.play,
};
