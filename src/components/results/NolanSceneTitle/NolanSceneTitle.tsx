import type { NolanTitle } from "@/components/results/NolanChart/NolanChart.types";
import { QuadrantTitle } from "@/components/results/QuadrantTitle/QuadrantTitle";
import { MODULE_TITLE_CLASS_NAME } from "@/constants/module-title";

// The name of the place the point stands in, as the head of the card writes
// it, on white as there: its tint is see-through. It keeps its room where this one place has no name, so the map under it
// stays.
export const NolanSceneTitle = (title: NolanTitle) => (
  <div data-testid="nolan-scene-title" className="grid h-8 min-w-0">
    {title.look !== "plain" ? (
      <div className="min-w-0 rounded-lg bg-white">
        <QuadrantTitle {...title} look={title.look} />
      </div>
    ) : (
      title.name && (
        <p className={`${MODULE_TITLE_CLASS_NAME} bg-white`}>{title.name}</p>
      )
    )}
  </div>
);
