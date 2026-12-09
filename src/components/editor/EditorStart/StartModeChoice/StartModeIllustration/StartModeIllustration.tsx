import type { StartModeIllustrationProps } from "./StartModeIllustration.types";

// The picture of a way to start, on a 72 px grey tile: an empty dashed page
// for starting on one's own, a speech bubble with a spark for an AI
// assistant, a page laid over another for a copy, a page with an arrow
// coming in for a draft file. Decoration only: the card's name says it.
export const StartModeIllustration = ({ mode }: StartModeIllustrationProps) => (
  <span
    aria-hidden
    className="flex size-18 shrink-0 items-center justify-center rounded-xl bg-gi-ash"
  >
    <span className="relative size-12">
      {mode === "blank" && (
        <span className="absolute top-1.5 left-1.5 size-9 rounded-lg border-2 border-dashed border-gi-dark-ash" />
      )}
      {mode === "ai" && (
        <svg
          viewBox="0 0 48 48"
          className="size-12 text-gi-primary"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path
            d="M10 9h28a4 4 0 0 1 4 4v17a4 4 0 0 1-4 4H22l-8 7v-7h-4a4 4 0 0 1-4-4V13a4 4 0 0 1 4-4Z"
            className="fill-white"
          />
          <path
            d="m24 14 2 5.5 5.5 2-5.5 2-2 5.5-2-5.5-5.5-2 5.5-2Z"
            className="fill-current"
          />
        </svg>
      )}
      {mode === "copy" && (
        <>
          <span className="absolute top-1 left-1 h-8 w-6.5 rounded-sm bg-gi-dark-ash" />
          <span className="absolute top-3 left-4.5 h-8 w-6.5 rounded-sm border-2 border-gi-primary bg-white" />
          <span className="absolute top-5.5 left-6 h-0.75 w-3.5 rounded-full bg-gi-primary" />
          <span className="absolute top-7.25 left-6 h-0.75 w-2.5 rounded-full bg-gi-primary" />
        </>
      )}
      {mode === "file" && (
        <svg
          viewBox="0 0 48 48"
          className="size-12 text-gi-primary"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path
            d="M13 6h15l9 9v25a2 2 0 0 1-2 2H13a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z"
            className="fill-white"
          />
          <path d="M28 6v9h9" />
          <path d="M24 20v13m-5-5 5 5 5-5" />
        </svg>
      )}
    </span>
  </span>
);
