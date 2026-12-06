import type { ResolvedHeader } from "@/types/results";

export interface CanvasHeaderProps {
  moduleId: string;
  resolved?: ResolvedHeader; // what the sample result names; absent: the header points at nothing yet
  name: string; // "Nagłówek"
  notice?: string; // what it is missing, when "Do uzupełnienia" lists it
  isSelected: boolean;
  onSelect: () => void;
}
