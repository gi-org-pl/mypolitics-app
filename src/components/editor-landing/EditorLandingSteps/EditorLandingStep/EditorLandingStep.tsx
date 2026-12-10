import { useIsHydrated } from "@/utils/router/useIsHydrated";

import type { EditorLandingStepProps } from "./EditorLandingStep.types";

// One step of making a quiz: its number in a teal disc, its name and line,
// beside the real piece of the editor it is done in, on the white card of
// the home page's editor block (under the text on a phone). The piece is a
// picture here: it cannot be focused or changed. The editor's pieces are
// drawn for a browser only (they read its settings while rendering), so the
// prerendered page has the step's text and an empty card the piece fills
// once the page is hydrated.
export const EditorLandingStep = ({
  number,
  title,
  text,
  note,
  children,
}: EditorLandingStepProps) => {
  const isHydrated = useIsHydrated();

  return (
    <li className="grid grid-cols-1 gap-4 md:gap-6 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:items-start lg:gap-12">
      <div className="flex gap-4 text-gi-primary">
        <span
          aria-hidden="true"
          className="flex size-10 shrink-0 items-center justify-center rounded-full bg-gi-primary font-(family-name:--font-family-poppins) text-lg leading-none font-bold text-white"
        >
          {number}
        </span>
        <div className="flex min-w-0 flex-col gap-1.5 pt-1.5">
          <h3 className="font-(family-name:--font-family-poppins) text-xl leading-7 font-bold md:text-2xl md:leading-8">
            {title}
          </h3>
          <p className="text-base leading-5.5 text-gi-dark-gray md:text-lg md:leading-6.5">
            {text}
          </p>
          {note && (
            <p className="pt-1 text-sm leading-4.5 text-gi-dark-gray">{note}</p>
          )}
        </div>
      </div>
      <div
        inert
        data-testid="editor-landing-step-piece"
        className="w-full min-w-0 overflow-hidden rounded-3xl bg-white p-4 shadow-lg md:p-6"
      >
        {isHydrated && children}
      </div>
    </li>
  );
};
