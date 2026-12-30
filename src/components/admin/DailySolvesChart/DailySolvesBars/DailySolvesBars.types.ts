export interface DailySolvesBarsProps {
  counts: readonly number[];
  pointed?: number; // the index of the day that is pointed at
  toDay: (index: number) => string;
  onPoint: (index: number | undefined) => void;
}
