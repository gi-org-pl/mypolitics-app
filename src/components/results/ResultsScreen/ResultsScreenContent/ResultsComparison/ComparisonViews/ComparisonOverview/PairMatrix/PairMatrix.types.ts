import type { DrawnPerson, PairMatrixCell } from "@/types/comparison";

export interface PairMatrixProps {
  people: DrawnPerson[]; // everyone of the comparison, the taker first
  rows: PairMatrixCell[][]; // the lower triangle: row r holds the pairs of person r + 1 with each person before them
  onPairOpen?: (first: number, second: number) => void; // absent = the cells are not controls
}
