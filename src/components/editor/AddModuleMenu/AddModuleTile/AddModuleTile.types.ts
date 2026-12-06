import type { ResultModuleType } from "@/types/results";

export interface AddModuleTileProps {
  type: ResultModuleType;
  name: string; // the type's name: "Ranking", "Kompas"
  line: string; // what the module shows, in one short line
  isAdded: boolean; // a type a quiz has once, and this one has it: dimmed, "Dodany", not offered
  onAdd: () => void;
}
