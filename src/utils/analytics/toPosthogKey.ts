// The key of a PostHog project from configuration: `phc_` followed by letters
// and digits, spaces around it ignored. Anything else, or nothing, is no
// project; a personal key (`phx_`), which is a secret, is refused with it.
export const toPosthogKey = (value?: string): string | undefined => {
  const key = value?.trim();

  return key && /^phc_\w+$/.test(key) ? key : undefined;
};
