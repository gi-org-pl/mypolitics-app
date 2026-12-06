import type { StartSource } from "../../EditorStart.types";

export interface StartSourceListProps {
  sources: readonly StartSource[];
  query: string;
  onQueryChange: (query: string) => void;
  sourceKey?: string; // the chosen source
  onChange: (key: string) => void;
}
