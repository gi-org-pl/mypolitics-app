import { ActionList, Select } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";

import { ORIENTATION_KINDS } from "@/constants/quiz-draft";
import { toOrientationKind } from "@/utils/quiz-draft/toOrientationKind";
import { KindLabel } from "./KindLabel/KindLabel";
import {
  TYPE_SELECT_CLASS_NAME,
  TYPE_SELECT_LIST_CLASS_NAME,
  TYPE_SELECT_WRAPPER_CLASS_NAME,
} from "./OrientationTypeSelect.constants";
import type { OrientationTypeSelectProps } from "./OrientationTypeSelect.types";

// The kind of an orientation in its form: Athena's select with every kind of
// the table, each with its icon - all of them, also the kinds no orientation
// has yet. A kind the table does not know is shown as "Inne".
export const OrientationTypeSelect = ({
  value,
  onChange,
  kinds = ORIENTATION_KINDS,
}: OrientationTypeSelectProps) => {
  const { t, i18n } = useLingui();
  const current = toOrientationKind(value, kinds);

  return (
    <div className={TYPE_SELECT_WRAPPER_CLASS_NAME}>
      <Select
        aria-label={t`Typ orientacji`}
        value={
          <KindLabel
            kind={current}
            label={i18n._(kinds[current].label)}
            kinds={kinds}
          />
        }
        className={TYPE_SELECT_CLASS_NAME}
      >
        <ActionList
          className={TYPE_SELECT_LIST_CLASS_NAME}
          items={Object.entries(kinds).map(([kind, definition]) => ({
            label: (
              <KindLabel
                kind={kind}
                label={i18n._(definition.label)}
                kinds={kinds}
              />
            ),
            isSelected: kind === current,
            onClick: () => onChange(kind),
          }))}
        />
      </Select>
    </div>
  );
};
