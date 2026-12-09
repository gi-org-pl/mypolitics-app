import { useId } from "react";

import type { EduDevicePreviewProps } from "./EduDevicePreview.types";

// A phone around real screens of the app, as an illustration: a dark bezel
// with rounded corners and a white screen with the app's own components on
// it. The screen is inert - it shows, it cannot be used - and the caption
// under the phone says what it shows.
export const EduDevicePreview = ({
  children,
  label,
}: EduDevicePreviewProps) => {
  const captionId = useId();

  return (
    <figure
      aria-labelledby={captionId}
      className="flex w-full max-w-80 flex-col items-center gap-3"
    >
      <div className="w-full rounded-[2.5rem] bg-mp-dark-teal p-2.5 shadow-lg">
        <div
          inert
          className="flex min-h-120 w-full flex-col gap-4 overflow-hidden rounded-[2rem] bg-white px-4 pt-8 pb-6 text-gi-primary"
        >
          {children}
        </div>
      </div>
      <figcaption
        id={captionId}
        className="text-center text-sm leading-5 text-gi-dark-gray"
      >
        {label}
      </figcaption>
    </figure>
  );
};
