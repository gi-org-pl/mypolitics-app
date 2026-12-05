import { MODULE_ILLUSTRATIONS } from "./ModuleIllustration.constants";
import type { ModuleIllustrationProps } from "./ModuleIllustration.types";

// A short picture of how a module works, for its explanation: the module's
// own visuals at a small size, with placeholder data that names nothing and
// carries no number. Each one says in words what it shows, for assistive
// technology. A type with no illustration draws nothing.
export const ModuleIllustration = ({ type }: ModuleIllustrationProps) => {
  const entry = MODULE_ILLUSTRATIONS[type];

  if (!entry) return null;

  const { Illustration, frameClassName = "" } = entry;

  return (
    <div
      data-testid="module-illustration"
      className="w-full min-w-0 rounded-2xl bg-gi-light-gray p-4"
    >
      <div className={`w-full min-w-0 ${frameClassName}`}>
        <Illustration />
      </div>
    </div>
  );
};
