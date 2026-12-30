// The components that show the remembered demographics: a change made on this
// page tells them at once (the storage event comes from other tabs only).
export const rememberedDemographicsListeners = new Set<() => void>();

export const notifyRememberedDemographics = (): void => {
  for (const listener of rememberedDemographicsListeners) listener();
};
