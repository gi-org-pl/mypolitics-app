import { useLingui } from "@lingui/react/macro";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { fn } from "storybook/test";

import type { ResultModuleDraftValue } from "@/types/quiz-draft";
import { removeModuleValue } from "@/utils/quiz-draft/operations/removeModuleValue";
import { setModuleReferences } from "@/utils/quiz-draft/operations/setModuleReferences";
import { setModuleValue } from "@/utils/quiz-draft/operations/setModuleValue";

import { CompassSettings } from "../CompassSettings/CompassSettings";
import { ModuleSettingsPanel } from "./ModuleSettingsPanel";
import {
  createSettingsDraft,
  findSettingsModule,
  toSettingsData,
} from "./ModuleSettingsPanel.fixtures";

const draft = createSettingsDraft();

const meta = {
  title: "Editor/ModuleSettingsPanel",
  component: ModuleSettingsPanel,
  args: {
    module: findSettingsModule(draft, "header"),
    lang: "pl",
    orientationGroups: [],
    axes: [],
    onValueChange: fn(),
    onValueRemove: fn(),
    onOrientationsChange: fn(),
    onAxesChange: fn(),
    onEditAxes: fn(),
    onDelete: fn(),
    onClose: fn(),
  },
  // The story keeps the sample quiz, so every control shows its result: the
  // module is the sample quiz's module of the story's type, and its
  // orientations and axes are the quiz's.
  render: function Render(args) {
    const { i18n } = useLingui();
    const [current, setCurrent] = useState(draft);
    const moduleId = args.module.id;
    const module =
      current.resultModules.find(({ id }) => id === moduleId) ?? args.module;
    const data = toSettingsData(current, i18n);
    const onValueChange = (key: string, value: ResultModuleDraftValue) => {
      setCurrent((each) => setModuleValue(each, moduleId, key, value));
      args.onValueChange(key, value);
    };
    const onValueRemove = (key: string) => {
      setCurrent((each) => removeModuleValue(each, moduleId, key));
      args.onValueRemove(key);
    };
    const onAxesChange = (ids: string[]) => {
      setCurrent((each) => setModuleReferences(each, moduleId, "axisIds", ids));
      args.onAxesChange(ids);
    };

    return (
      <ModuleSettingsPanel
        {...args}
        {...data}
        module={module}
        compassSettings={
          module.type === "nolan_chart" && (
            <CompassSettings
              module={module}
              lang={data.lang}
              axes={data.axes.map((axis, index) => ({
                ...axis,
                kind: current.axes[index].kind,
              }))}
              onValueChange={onValueChange}
              onValueRemove={onValueRemove}
              onAxesChange={onAxesChange}
            />
          )
        }
        onValueChange={onValueChange}
        onValueRemove={onValueRemove}
        onOrientationsChange={(ids) => {
          setCurrent((each) =>
            setModuleReferences(each, moduleId, "orientationIds", ids),
          );
          args.onOrientationsChange(ids);
        }}
        onAxesChange={onAxesChange}
      />
    );
  },
} satisfies Meta<typeof ModuleSettingsPanel>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Header: Story = {};

export const Ranking: Story = {
  args: { module: findSettingsModule(draft, "horizontal_bar") },
};

export const SingleAxis: Story = {
  args: { module: findSettingsModule(draft, "single_axis") },
};

export const DoubleAxis: Story = {
  args: { module: findSettingsModule(draft, "double_axis") },
};

export const AxisSet: Story = {
  args: { module: findSettingsModule(draft, "multi_axis") },
};

export const Archetype: Story = {
  args: { module: findSettingsModule(draft, "archetype") },
};

export const Traits: Story = {
  args: { module: findSettingsModule(draft, "traits") },
};

// The compass: its own settings ("CompassSettings") over its axis button and
// description.
export const Compass: Story = {
  args: { module: findSettingsModule(draft, "nolan_chart") },
};

// A phone: the sheet from the bottom over the dimmed editor.
export const Phone: Story = {
  args: { module: findSettingsModule(draft, "horizontal_bar") },
  globals: { viewport: { value: "mobile1", isRotated: false } },
};
