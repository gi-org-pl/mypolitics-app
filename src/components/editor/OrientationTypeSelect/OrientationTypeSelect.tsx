import { ActionList, Select } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";
import { KindLabel } from "@/components/editor/KindLabel/KindLabel";
import {
  EDITOR_SELECT_CLASS_NAME,
  EDITOR_SELECT_LIST_CLASS_NAME,
  EDITOR_SELECT_WRAPPER_CLASS_NAME,
} from "@/constants/editor";
import { ORIENTATION_KINDS } from "@/constants/quiz-draft";
import { toOrientationKind } from "@/utils/quiz-draft/toOrientationKind";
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
    <div className={EDITOR_SELECT_WRAPPER_CLASS_NAME}>
      <Select
        aria-label={t`Typ orientacji`}
        value={
          <KindLabel
            kind={current}
            label={i18n._(kinds[current].label)}
            kinds={kinds}
          />
        }
        className={EDITOR_SELECT_CLASS_NAME}
      >
        <ActionList
          className={EDITOR_SELECT_LIST_CLASS_NAME}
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
