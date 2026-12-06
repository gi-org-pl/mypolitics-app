import { ModuleIllustration } from "@/components/results/ModuleIllustration/ModuleIllustration";
import { HEADER_MODULE_TYPE } from "@/constants/results";
import { AddModuleHeaderDrawing } from "./AddModuleHeaderDrawing/AddModuleHeaderDrawing";
import { THUMBNAIL_FRAMES } from "./AddModuleThumbnail.constants";
import type { AddModuleThumbnailProps } from "./AddModuleThumbnail.types";

// A small picture of a module type on a grey frame: the illustration the
// results show in the explanation of the module, drawn at twice the size and
// scaled down to half, so it keeps its proportions in a card of a fixed
// height. A card narrower than a phone's tile draws it at two and a half
// times and scales it to 40%, so that its rows do not wrap out of the card. The header has no illustration and gets a drawing of its band. The
// picture is for the eye only and takes no presses.
export const AddModuleThumbnail = ({ type }: AddModuleThumbnailProps) => (
  <div aria-hidden inert className="w-full rounded-xl bg-gi-ash p-2">
    <div className="@container relative h-18 w-full overflow-hidden rounded-lg border border-gi-ash bg-white">
      <div className="pointer-events-none absolute top-0 left-0 flex h-[250%] w-[250%] origin-top-left scale-40 items-center justify-center p-3 @min-[7rem]:h-[200%] @min-[7rem]:w-[200%] @min-[7rem]:scale-50">
        {type === HEADER_MODULE_TYPE ? (
          <AddModuleHeaderDrawing />
        ) : (
          <div className={`min-w-0 ${THUMBNAIL_FRAMES[type] ?? "w-full"}`}>
            <ModuleIllustration type={type} />
          </div>
        )}
      </div>
    </div>
  </div>
);
