// The components that show whether a quiz was begun: a change of the stored
// progress made on this page tells them at once (the storage event comes from
// other tabs only).
export const surveyProgressListeners = new Set<() => void>();

export const notifySurveyProgress = (): void => {
  for (const listener of surveyProgressListeners) listener();
};
