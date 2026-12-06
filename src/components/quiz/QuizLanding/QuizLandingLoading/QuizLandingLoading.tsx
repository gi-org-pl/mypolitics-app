import { Trans } from "@lingui/react/macro";

// The quiz is on its way: the band of the quiz stands empty where its name
// will be. Nothing to read and nothing to press; assistive technology is told
// what is going on.
export const QuizLandingLoading = () => (
  <div role="status" className="w-full">
    <span className="sr-only">
      <Trans>Wczytywanie quizu</Trans>
    </span>
    <div
      aria-hidden="true"
      className="min-h-80 w-full bg-mp-dark-teal md:min-h-100"
    />
  </div>
);
