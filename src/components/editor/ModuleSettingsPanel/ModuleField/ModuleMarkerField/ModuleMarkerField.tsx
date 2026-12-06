import { Switch } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";
import { useId } from "react";
import { SettingsField } from "@/components/editor/SettingsField/SettingsField";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { findModuleValue } from "@/utils/quiz-draft/keys/findModuleValue";
import type { ModuleMarkerFieldProps } from "./ModuleMarkerField.types";
import { useMarkerField } from "./utils/useMarkerField";

// The marker: the reference line on the module's bars - its place in a small
// box, and the switch that shows it. A place the key table refuses (not a
// whole number from 0 to 100) is said under the box and not written. While
// the marker is off, the box keeps its place and cannot be typed in.
export const ModuleMarkerField = ({
  module,
  onChange,
}: ModuleMarkerFieldProps) => {
  const { t } = useLingui();
  const id = useId();
  const marker = useMarkerField(findModuleValue(module, "marker"), onChange);

  return (
    <SettingsField
      label={t`Znacznik`}
      htmlFor={id}
      error={
        marker.isRefused
          ? t`Wpisz liczbę od ${marker.min} do ${marker.max}.`
          : undefined
      }
    >
      <div className="flex items-center gap-3">
        <input
          id={id}
          inputMode="numeric"
          value={marker.text}
          disabled={!marker.isOn}
          aria-invalid={marker.isRefused || undefined}
          onChange={(event) => marker.onTextChange(event.target.value)}
          className={`h-7 w-14 rounded-full border bg-white px-2 text-center text-sm leading-4.5 text-gi-primary disabled:opacity-50 ${marker.isRefused ? "border-gi-red" : "border-gi-light-gray-dark"} ${FOCUS_CLASS_NAME}`}
        />
        <Switch
          aria-label={t`Pokaż znacznik`}
          checked={marker.isOn}
          onCheckedChange={marker.onSwitch}
        />
      </div>
    </SettingsField>
  );
};
