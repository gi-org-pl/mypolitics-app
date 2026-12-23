import { Button, Modal } from "@gi-org-pl/athena";
import { Trans, useLingui } from "@lingui/react/macro";
import { useId } from "react";

import { SettingsField } from "@/components/editor/SettingsField/SettingsField";
import { DialogPortal } from "@/components/shared/DialogPortal/DialogPortal";
import { SegmentedChoice } from "@/components/shared/SegmentedChoice/SegmentedChoice";
import {
  TALL_BUTTON_CLASS_NAME,
  TALL_OUTLINED_BUTTON_CLASS_NAME,
} from "@/constants/button";
import {
  INFO_DIALOG_CLASS_NAME,
  INFO_DIALOG_TEXT_CLASS_NAME,
  INFO_DIALOG_TITLE_CLASS_NAME,
} from "@/constants/dialog";
import { useStableCallback } from "@/utils/function/useStableCallback";

import { COMPASS_CORNERS, COMPASS_POLES } from "../CompassSettings.constants";
import { CompassNameField } from "./CompassNameField/CompassNameField";
import { COMPASS_NAME_LEVELS } from "./CompassNamesDialog.constants";
import type {
  CompassNameLevel,
  CompassNamesDialogProps,
} from "./CompassNamesDialog.types";
import { CompassNamesMap } from "./CompassNamesMap/CompassNamesMap";
import { QuarterNamesRow } from "./QuarterNamesRow/QuarterNamesRow";
import { getPoleNameKey } from "./utils/getPoleNameKey";
import { getQuarterNameKeys } from "./utils/getQuarterNameKeys";
import { useCompassNames } from "./utils/useCompassNames";

// The names editor of the compass: every name the result can give a position on
// the map, in the language the editor edits. The small compass marks the
// corner being named; the name of the middle; then, for the level chosen
// (moderate - away from the middle, extreme - at the edge), a full and a
// short name for each corner and a name for each end of the two axes. The
// names are typed apart from the quiz: the save button writes those that
// changed, the cross, the cancel button and Escape leave the quiz as it was. A dialog over the
// editor on a computer, the whole screen on a phone.
export const CompassNamesDialog = ({
  module,
  lang,
  colors,
  axisNames,
  isPhone = false,
  onSave,
  onClose,
}: CompassNamesDialogProps) => {
  const { t, i18n } = useLingui();
  const close = useStableCallback(onClose);
  const levelLabelId = useId();
  const editing = useCompassNames(module, lang);
  const { names, level } = editing;
  const axisName = {
    horizontal: axisNames.horizontal || t`Oś X`,
    vertical: axisNames.vertical || t`Oś Y`,
  };

  return (
    <DialogPortal>
      <Modal
        isOpen
        onClose={close}
        closeLabel={t`Zamknij`}
        onKeyDown={(event) => {
          if (event.key !== "Escape") return;

          event.stopPropagation();
          onClose();
        }}
        className={`${INFO_DIALOG_CLASS_NAME} ${isPhone ? "mx-0 h-dvh max-h-dvh w-full max-w-none rounded-none border-0" : "w-160 max-w-[calc(100vw-2rem)]"}`}
        title={
          <span className={INFO_DIALOG_TITLE_CLASS_NAME}>
            {t`Nazwy na mapie kompasu`}
          </span>
        }
        actions={
          <div className="flex w-full flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <Button
              type="outlined"
              variant="primary"
              onClick={onClose}
              className={TALL_OUTLINED_BUTTON_CLASS_NAME}
            >
              {t`Anuluj`}
            </Button>
            <Button
              type="primary"
              variant="primary"
              onClick={() => onSave(editing.toChanges())}
              className={TALL_BUTTON_CLASS_NAME}
            >
              {t`Zapisz`}
            </Button>
          </div>
        }
      >
        <div className="flex flex-col gap-4 pt-2">
          <div className="flex flex-col items-center gap-4 sm:flex-row">
            <CompassNamesMap
              colors={colors}
              activeCorner={editing.activeCorner}
            />
            <p className={INFO_DIALOG_TEXT_CLASS_NAME}>
              <Trans>
                Nazwy pokazują się na mapie i w opisie wyniku. Pełna nazwa i
                krótka wersja na mały ekran.
              </Trans>
            </p>
          </div>
          <CompassNameField
            label={t`Środek`}
            value={names.centre}
            onChange={(text) => editing.setName("centre", text)}
          />
          <SettingsField
            label={t`Poziom`}
            labelId={levelLabelId}
            hint={
              <Trans>
                Blisko środka wynik dostaje nazwę środka. Dalej od środka -
                nazwę poziomu umiarkowanego, przy krawędzi - skrajnego.
              </Trans>
            }
          >
            <SegmentedChoice
              labelledBy={levelLabelId}
              look="raised"
              value={level}
              onChange={(id) => editing.setLevel(id as CompassNameLevel)}
              options={COMPASS_NAME_LEVELS.map(({ id, label }) => ({
                id,
                label: i18n._(label),
              }))}
            />
          </SettingsField>
          {COMPASS_CORNERS.map(({ key, heading }) => {
            const slots = getQuarterNameKeys(key, level);

            return (
              <QuarterNamesRow
                key={key}
                heading={i18n._(heading)}
                color={colors[key]}
                name={names[slots.full]}
                shortName={names[slots.short]}
                onNameChange={(text) => editing.setName(slots.full, text)}
                onShortNameChange={(text) => editing.setName(slots.short, text)}
                onFocus={() => editing.setActiveCorner(key)}
              />
            );
          })}
          <div className="grid gap-4 sm:grid-cols-2">
            {COMPASS_POLES.map(({ axis, side, name }) => {
              const slot = getPoleNameKey(axis, side, level);
              const axisLabel = axisName[axis];
              const sideName = i18n._(name);

              return (
                <CompassNameField
                  key={slot}
                  label={t`${axisLabel}: ${sideName}`}
                  value={names[slot]}
                  onChange={(text) => editing.setName(slot, text)}
                />
              );
            })}
          </div>
        </div>
      </Modal>
    </DialogPortal>
  );
};
