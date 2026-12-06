import { ActionList, Select } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";

import { KindLabel } from "@/components/editor/KindLabel/KindLabel";
import {
  EDITOR_SELECT_CLASS_NAME,
  EDITOR_SELECT_LIST_CLASS_NAME,
  EDITOR_SELECT_WRAPPER_CLASS_NAME,
} from "@/constants/editor";
import { ORIENTATION_KINDS } from "@/constants/quiz-draft";

import type { ModuleKindSelectProps } from "./ModuleKindSelect.types";

// The kind a module's orientations are picked by: Athena's select of the
// kinds the quiz has orientations of, each with its icon, as the orientation
// form names them in the plural. A module that shows a pick of its own says
// so; one that shows none asks for a kind. Picking a kind gives every
// orientation of it, in the kind's order.
export const ModuleKindSelect = ({
  labelledBy,
  groups,
  kind,
  hasPick,
  onChange,
}: ModuleKindSelectProps) => {
  const { t } = useLingui();
  const current = groups.find((group) => group.id === kind);

  return (
    <div className={EDITOR_SELECT_WRAPPER_CLASS_NAME}>
      <Select
        aria-labelledby={labelledBy}
        placeholder={hasPick ? t`Wybrane pojedynczo` : t`Wybierz rodzaj`}
        value={
          current && (
            <KindLabel
              kind={current.id}
              label={current.label}
              kinds={ORIENTATION_KINDS}
            />
          )
        }
        className={EDITOR_SELECT_CLASS_NAME}
      >
        <ActionList
          className={EDITOR_SELECT_LIST_CLASS_NAME}
          items={groups.map((group) => ({
            label: (
              <KindLabel
                kind={group.id}
                label={group.label}
                kinds={ORIENTATION_KINDS}
              />
            ),
            isSelected: group.id === kind,
            onClick: () => onChange(group.orientations.map(({ id }) => id)),
          }))}
        />
      </Select>
    </div>
  );
};
