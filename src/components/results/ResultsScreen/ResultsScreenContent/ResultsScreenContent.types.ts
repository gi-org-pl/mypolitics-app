import type { ResultsTab } from "../../ResultsHeader/ResultsHeader.types";
import type { ReadyResults } from "../ResultsScreen.types";
import type { ResultsComparisonProps } from "./ResultsComparison/ResultsComparison.types";

// A result that can be drawn, as the screen read and resolved it: the quiz,
// the result itself - the comparison tab needs its identifier and its
// answers - and what the header and the modules are given; and the
// comparison link it was opened with, if any. The tab that is shown is kept
// by whoever draws the page around it.
export type ResultsScreenContentProps = Pick<
  ReadyResults,
  "survey" | "result" | "resolved"
> &
  Pick<ResultsComparisonProps, "linkPeople" | "onLinkUsed"> & {
    activeTab: ResultsTab; // "results" where the quiz has no tabs
    onTabChange: (tab: ResultsTab) => void; // keep it stable between renders
  };
