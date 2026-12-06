import { useLingui } from "@lingui/react/macro";

import { PersonAvatar } from "@/components/results/PersonAvatar/PersonAvatar";
import { ModuleWrapper } from "@/components/shared/ModuleWrapper/ModuleWrapper";
import {
  AGREEMENT_LEVEL_CLASS_NAMES,
  AGREEMENT_LEVEL_ORDER,
} from "@/constants/comparison";
import { MatrixRow } from "./MatrixRow/MatrixRow";
import type { PairMatrixProps } from "./PairMatrix.types";

// Who agrees with whom in a group: every pair once, as the lower triangle of
// a table whose column and row headers are the people's icons, each cell the
// pair's score on a tint from difference to agreement, and the legend of the
// tints. Six people fit a phone: the columns share the width.
export const PairMatrix = ({ people, rows, onPairOpen }: PairMatrixProps) => {
  const { t } = useLingui();
  const columns = people.slice(0, -1);

  return (
    <ModuleWrapper
      title={t`Matryca zgodności`}
      ariaLabel={t`Matryca zgodności`}
    >
      <div className="flex w-full min-w-0 flex-col gap-3">
        <table className="w-full table-fixed border-separate border-spacing-1">
          <thead>
            <tr>
              <td className="w-8" />
              {columns.map((person) => (
                <th key={person.id} scope="col" className="max-w-20">
                  <span className="flex justify-center">
                    <PersonAvatar person={person} size="list" />
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((cells, index) => (
              <MatrixRow
                key={people[index + 1].id}
                people={people}
                cells={cells}
                columnCount={columns.length}
                onPairOpen={onPairOpen}
              />
            ))}
          </tbody>
        </table>
        <div
          aria-hidden="true"
          className="flex items-center justify-center gap-1.5 text-xs leading-4 font-bold text-gi-light-primary"
        >
          <span>{t`Różnice`}</span>
          {AGREEMENT_LEVEL_ORDER.map((level) => (
            <span
              key={level}
              className={`h-3 w-5 rounded-sm ${AGREEMENT_LEVEL_CLASS_NAMES[level]}`}
            />
          ))}
          <span>{t`Zgoda`}</span>
        </div>
      </div>
    </ModuleWrapper>
  );
};
