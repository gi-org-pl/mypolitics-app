import { Trans } from "@lingui/react/macro";

// "lub" between two ways of doing the same thing - Google and the form - on
// a hairline. A picture only: a screen reader goes from one to the other.
export const AuthDivider = () => (
  <div
    aria-hidden="true"
    className="flex items-center gap-3 text-sm leading-4 text-gi-primary/60"
  >
    <span className="h-px flex-1 bg-gi-dark-ash" />
    <Trans>lub</Trans>
    <span className="h-px flex-1 bg-gi-dark-ash" />
  </div>
);
