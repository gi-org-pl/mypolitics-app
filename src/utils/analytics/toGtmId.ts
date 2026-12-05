// A Google Tag Manager container identifier from configuration: `GTM-`
// followed by letters and digits, spaces around it ignored. Anything else,
// or nothing, is no container.
export const toGtmId = (value?: string): string | undefined => {
  const id = value?.trim().toUpperCase();

  return id && /^GTM-[A-Z0-9]+$/.test(id) ? id : undefined;
};
