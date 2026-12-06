import type { OrientationGroup } from "@/types/orientation";

export interface BasicsPoolProps {
  groups: readonly OrientationGroup[];
  isPhone: boolean; // a section between Opis and Osie, whose pills are not dragged
}
