import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn, userEvent, within } from "storybook/test";
import { PHONE_MEDIA_QUERY } from "@/constants/layout";
import { useMediaQuery } from "@/utils/dom/useMediaQuery";
import { GlossaryContext } from "@/utils/glossary/glossaryContext";

import { OrientationForm } from "./OrientationForm";
import {
  EDITED_ORIENTATION_VALUES,
  ICON_ORIENTATION_VALUES,
  NEW_ORIENTATION_VALUES,
  ORIENTATION_USES,
  OWN_IMAGE_ORIENTATION_VALUES,
  SILHOUETTE_ORIENTATION_VALUES,
} from "./OrientationForm.fixtures";
import type { OrientationFormProps } from "./OrientationForm.types";

const PHONE = { viewport: { value: "mobile1", isRotated: false } };

const openColors = async () => {
  await userEvent.click(
    within(document.body).getByRole("button", { name: /^Kolor / }),
  );
};

// The orientation form over the page: a new orientation (the emblem, 05),
// one being edited (the figure, 01), a silhouette (04), the colour choice,
// the checks on sending, the delete confirmation, and
// the phone, where the form fills the screen and the colours are a sheet.
// As in the editor, the window's width decides between computer and phone.
const WindowOrientationForm = (props: OrientationFormProps) => (
  <OrientationForm {...props} isPhone={useMediaQuery(PHONE_MEDIA_QUERY)} />
);

const meta = {
  title: "Editor/OrientationForm",
  component: OrientationForm,
  args: {
    isOpen: true,
    initialValues: EDITED_ORIENTATION_VALUES,
    takenNames: ["Kierowca", "Senior"],
    usedSymbols: ["chart", "tree"],
    uses: ORIENTATION_USES,
    onSubmit: fn(),
    onDelete: fn(),
    onClose: fn(),
  },
  render: (args) => <WindowOrientationForm {...args} />,
  decorators: [
    // "Awatar" and "Symbol" open the glossary, which the editor provides.
    (Story) => (
      <GlossaryContext value={fn()}>
        <Story />
      </GlossaryContext>
    ),
  ],
} satisfies Meta<typeof OrientationForm>;

export default meta;

type Story = StoryObj<typeof meta>;

export const New: Story = {
  args: {
    isNew: true,
    initialValues: { ...NEW_ORIENTATION_VALUES, name: "Niskie podatki" },
    onDelete: undefined,
  },
};

export const ColourChoice: Story = {
  args: New.args,
  play: openColors,
};

export const Edit: Story = {};

export const Silhouette: Story = {
  args: {
    isNew: true,
    initialValues: SILHOUETTE_ORIENTATION_VALUES,
    onDelete: undefined,
  },
};

// An orientation drawn with an icon of the set, the icons of the others
// faded.
export const Icon: Story = {
  args: {
    initialValues: ICON_ORIENTATION_VALUES,
    usedIcons: ["fa-peace", "fa-scale-balanced"],
  },
};

// A party imported with its own logo: the logo stays until another tile is
// chosen.
export const OwnImage: Story = {
  args: { initialValues: OWN_IMAGE_ORIENTATION_VALUES },
};

export const RenameWithGenderedForms: Story = {
  args: { hasGenderedForms: true },
  play: async () => {
    const name = within(document.body).getByRole("textbox", { name: "Nazwa" });

    await userEvent.clear(name);
    await userEvent.type(name, "Cyklista");
  },
};

export const TakenName: Story = {
  args: { initialValues: { ...EDITED_ORIENTATION_VALUES, name: "Kierowca" } },
};

export const SentWithProblems: Story = {
  args: {
    isNew: true,
    initialValues: { ...NEW_ORIENTATION_VALUES, website: "rower.pl" },
    onDelete: undefined,
  },
  play: async () => {
    await userEvent.click(
      within(document.body).getByRole("button", { name: "Dodaj orientację" }),
    );
  },
};

export const ImportedColour: Story = {
  args: { initialValues: { ...EDITED_ORIENTATION_VALUES, color: "#1D6F42" } },
};

export const DeleteConfirmation: Story = {
  play: async () => {
    await userEvent.click(
      within(document.body).getByRole("button", { name: "Usuń" }),
    );
  },
};

export const Phone: Story = {
  args: New.args,
  globals: PHONE,
};

export const PhoneColourChoice: Story = {
  args: New.args,
  globals: PHONE,
  play: openColors,
};

export const PhoneEdit: Story = {
  globals: PHONE,
};

export const PhoneIcon: Story = {
  args: Icon.args,
  globals: PHONE,
};
