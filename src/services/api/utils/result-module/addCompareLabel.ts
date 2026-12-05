import type { ResultModule } from "@/types/results";

const COMPARE_LABEL_KEY = "label.compare";

// The modules of a quiz with the name of the comparison added to the copies of
// its header: a parameter of the app, which the API does not hold. A header
// that holds a name of its own keeps it. Without a name, or a header, the
// modules stay as they are.
export const addCompareLabel = (
  modules: ResultModule[],
  label?: string,
): ResultModule[] =>
  label === undefined
    ? modules
    : modules.map((module) =>
        module.type === "header" &&
        !Object.hasOwn(module.copies, COMPARE_LABEL_KEY)
          ? {
              ...module,
              copies: { ...module.copies, [COMPARE_LABEL_KEY]: label },
            }
          : module,
      );
