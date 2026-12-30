import type { DraftReplacement } from "@/types/editor";

export interface ReplaceStatusProps {
  replacement?: DraftReplacement;
  onSwap: () => void;
}
