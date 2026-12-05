import type { PairMatrixCell } from "@/types/comparison";

export interface MatrixCellProps {
  cell: PairMatrixCell;
  firstName: string; // the person of the column
  secondName: string; // the person of the row
  onOpen?: () => void; // absent = the cell is not a control
}
