import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { expect, fn, userEvent, within } from "storybook/test";

import { removeModuleValue } from "@/utils/quiz-draft/operations/removeModuleValue";
import { setModuleReferences } from "@/utils/quiz-draft/operations/setModuleReferences";
import { setModuleValue } from "@/utils/quiz-draft/operations/setModuleValue";

import { CompassSettings } from "./CompassSettings";
import {
  createCompassDraft,
  findCompassModule,
  toCompassAxes,
} from "./CompassSettings.fixtures";

const draft = createCompassDraft();

const meta = {
  title: "Editor/CompassSettings",
  component: CompassSettings,
  args: {
    module: findCompassModule(draft),
    lang: "pl",
    axes: toCompassAxes(draft),
    onValueChange: fn(),
    onValueRemove: fn(),
    onAxesChange: fn(),
  },
  // The story keeps the sample quiz, so that every control shows its result.
  render: function Render(args) {
    const [current, setCurrent] = useState(draft);
    const moduleId = args.module.id;
    const module =
      current.resultModules.find(({ id }) => id === moduleId) ?? args.module;

    return (
      <CompassSettings
        {...args}
        module={module}
        onValueChange={(key, value) => {
          setCurrent((each) => setModuleValue(each, moduleId, key, value));
          args.onValueChange(key, value);
        }}
        onValueRemove={(key) => {
          setCurrent((each) => removeModuleValue(each, moduleId, key));
          args.onValueRemove(key);
        }}
        onAxesChange={(ids) => {
          setCurrent((each) =>
            setModuleReferences(each, moduleId, "axisIds", ids),
          );
          args.onAxesChange(ids);
        }}
      />
    );
  },
} satisfies Meta<typeof CompassSettings>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Settings: Story = {};

// No compass axes in the quiz yet: each select says so.
export const NoCompassAxes: Story = {
  args: {
    module: { ...findCompassModule(draft), axisIds: [] },
    axes: toCompassAxes(draft).map((axis) => ({ ...axis, kind: "regular" })),
  },
};

// The palette of the top right corner, open.
export const ColourPicker: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole("button", {
        name: "Kolor ćwiartki: prawa góra",
      }),
    );
    await expect(
      within(canvasElement).getByRole("menu", {
        name: "Kolor ćwiartki: prawa góra",
      }),
    ).toBeVisible();
  },
};

// The names editor, the top right corner being named.
export const NamesEditor: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole("button", { name: "Nazwy na mapie" }),
    );
    const body = within(canvasElement.ownerDocument.body);

    await userEvent.click(
      body.getByRole("textbox", { name: "Prawa góra: pełna nazwa" }),
    );
    await expect(body.getByRole("dialog")).toBeVisible();
  },
};

// A phone: the palette is a sheet from the bottom.
export const Phone: Story = {
  globals: { viewport: { value: "mobile1", isRotated: false } },
  play: ColourPicker.play,
};

// A phone: the names editor takes the whole screen.
export const PhoneNamesEditor: Story = {
  globals: { viewport: { value: "mobile1", isRotated: false } },
  play: NamesEditor.play,
};
