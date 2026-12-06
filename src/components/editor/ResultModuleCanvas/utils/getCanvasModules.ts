import { HEADER_MODULE_TYPE, RESULT_MODULE_TYPES } from "@/constants/results";
import type { ResultModuleType } from "@/types/results";
import type { Survey } from "@/types/survey";
import { getSampleResult } from "@/utils/result-modules/getSampleResult";
import { resolveResult } from "@/utils/result-modules/resolveResult";

import type { CanvasModules } from "../ResultModuleCanvas.types";

const isKnownType = (type: string): type is ResultModuleType =>
  (RESULT_MODULE_TYPES as readonly string[]).includes(type);

// The modules of the canvas, each with what the sample result draws in it:
// the header apart, the others in their columns, all in their order. A
// module of a type this app does not know is left out, since nothing could
// draw it.
export const getCanvasModules = (survey: Survey): CanvasModules => {
  const modules = survey.resultModules
    .filter(({ type }) => isKnownType(type))
    .sort((a, b) => a.position - b.position);
  const known = { ...survey, resultModules: modules };
  const resolved = resolveResult(known, getSampleResult(known));
  const header = modules.find(({ type }) => type === HEADER_MODULE_TYPE);
  const items = modules
    .filter((module) => module !== header)
    .map((module) => ({
      module,
      resolved: resolved.modules.find(({ id }) => id === module.id),
    }));

  return {
    header: header && { module: header, resolved: resolved.header },
    start: items.filter(({ module }) => module.column === "start"),
    end: items.filter(({ module }) => module.column === "end"),
    orderedIds: modules.map(({ id }) => id),
  };
};
