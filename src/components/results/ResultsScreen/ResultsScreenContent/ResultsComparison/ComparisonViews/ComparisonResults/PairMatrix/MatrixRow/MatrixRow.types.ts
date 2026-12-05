import type { DrawnPerson, PairMatrixCell } from "@/types/comparison";

export interface MatrixRowProps {
  people: DrawnPerson[]; // everyone of the comparison, the taker first
  cells: PairMatrixCell[]; // the pairs of the person of this row with each person before them
  columnCount: number; // the columns of the table: everyone but the last person
  onPairOpen?: (first: number, second: number) => void;
}
