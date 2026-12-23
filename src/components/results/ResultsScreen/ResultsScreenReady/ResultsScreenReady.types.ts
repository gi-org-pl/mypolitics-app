import type { ResultsScreenContentProps } from "../ResultsScreenContent/ResultsScreenContent.types";

export type ResultsScreenReadyProps = Omit<
  ResultsScreenContentProps,
  "activeTab" | "onTabChange"
>;
