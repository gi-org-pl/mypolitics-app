import { Trans } from "@lingui/react/macro";

// The shell's outline while the draft is read: the title, the actions, the
// tabs and the sheet as quiet grey shapes, with the reading announced.
export const EditorDraftSkeleton = () => (
  <div
    aria-busy="true"
    className="flex w-full flex-col bg-white md:rounded-3xl md:border md:border-gi-dark-ash"
  >
    <p role="status" className="sr-only">
      <Trans>Wczytywanie szkicu…</Trans>
    </p>
    <div
      aria-hidden
      className="flex items-center gap-4 px-4 py-3 md:px-6 md:py-5"
    >
      <span className="h-10 w-3/5 max-w-75 animate-pulse rounded-xl bg-gi-ash motion-reduce:animate-none" />
      <span className="ml-auto h-10 w-10 animate-pulse rounded-full bg-gi-ash motion-reduce:animate-none md:w-100" />
    </div>
    <div aria-hidden className="flex gap-1 md:px-6">
      <span className="h-12 flex-1 rounded-t-2xl bg-gi-ash md:w-31 md:flex-none" />
    </div>
    <div aria-hidden className="h-96 bg-gi-ash md:rounded-b-3xl" />
  </div>
);
