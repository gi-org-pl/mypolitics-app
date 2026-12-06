import type { OrientationKindDefinition } from "@/types/quiz-draft";

export interface KindLabelProps {
  kind: string;
  label: string;
  kinds: Record<string, OrientationKindDefinition>;
}
