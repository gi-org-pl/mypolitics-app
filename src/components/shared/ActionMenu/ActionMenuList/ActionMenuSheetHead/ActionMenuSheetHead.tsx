import type { ActionMenuSheetHeadProps } from "./ActionMenuSheetHead.types";

// The top of the phone's sheet: its handle and the title. The menu
// already carries the title as its name, so this is for the eye only.
export const ActionMenuSheetHead = ({ title }: ActionMenuSheetHeadProps) => (
  <div aria-hidden="true" className="flex flex-col gap-3">
    <span className="mx-auto h-1 w-10 shrink-0 rounded-xs bg-gi-dark-ash" />
    <p className="font-(family-name:--font-family-poppins) text-lg leading-6 font-bold wrap-break-word text-gi-primary">
      {title}
    </p>
  </div>
);
