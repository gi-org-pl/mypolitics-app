import { PersonAvatar } from "@/components/results/PersonAvatar/PersonAvatar";

import { MatrixCell } from "../MatrixCell/MatrixCell";
import type { MatrixRowProps } from "./MatrixRow.types";

// One row of the matrix of pairs: the icon of its person as the row header,
// a cell for each person before them, and empty cells for the rest of the
// columns, above the diagonal.
export const MatrixRow = ({
  people,
  cells,
  columnCount,
  onPairOpen,
}: MatrixRowProps) => {
  const person = people[cells[0].second];

  return (
    <tr>
      <th scope="row" className="w-8">
        <PersonAvatar person={person} size="list" />
      </th>
      {cells.map((cell) => (
        <MatrixCell
          key={cell.first}
          cell={cell}
          firstName={people[cell.first].name}
          secondName={person.name}
          onOpen={onPairOpen && (() => onPairOpen(cell.first, cell.second))}
        />
      ))}
      {Array.from({ length: columnCount - cells.length }, (_, index) => (
        <td key={`empty-${index}`} />
      ))}
    </tr>
  );
};
