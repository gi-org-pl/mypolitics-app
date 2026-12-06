import type { ModulesComparison, ResolvedModule } from "@/types/results";

export interface ResultsColumnsProps {
  modules: ResolvedModule[]; // only the ones that can be drawn, in the order they are drawn
  comparison?: ModulesComparison; // absent = the modules are drawn for one side alone
  group?: ModulesComparison[]; // every other of a group, in order. Given = the modules that can draw several people draw them all
}
