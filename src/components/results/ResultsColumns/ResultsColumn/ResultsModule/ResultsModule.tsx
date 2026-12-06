import { ModuleDrawing } from "@/components/results/ModuleDrawing/ModuleDrawing";
import { ErrorBoundary } from "@/components/shared/ErrorBoundary/ErrorBoundary";
import type { ResultsModuleProps } from "./ResultsModule.types";

// The place of one module among the others. Its order is its place in the
// list of the whole result: that is what sorts the modules of both columns
// into one column on a narrow sheet.
//
// A module that throws while it draws is contained here: it is not drawn, and
// the rest of the screen stays. A place with nothing in it takes no room, so
// the modules below move up. The same holds for a module that fails with
// the other side of a comparison laid over it.
export const ResultsModule = ({
  module,
  order,
  comparison,
  group,
}: ResultsModuleProps) => (
  <div className="min-w-0 empty:hidden" style={{ order }}>
    <ErrorBoundary>
      <ModuleDrawing module={module} comparison={comparison} group={group} />
    </ErrorBoundary>
  </div>
);
