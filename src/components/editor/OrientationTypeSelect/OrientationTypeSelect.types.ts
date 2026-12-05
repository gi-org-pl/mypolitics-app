import type { OrientationKindDefinition } from "@/types/quiz-draft";

export interface OrientationTypeSelectProps {
  value: string; // the orientation's kind
  onChange: (kind: string) => void;
  kinds?: Record<string, OrientationKindDefinition>; // the kind table; the app's by default
}
