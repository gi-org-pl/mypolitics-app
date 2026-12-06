// The components that follow the stop-motion button: a change made on the
// page tells them at once (the storage event comes from other tabs only).
export const motionPauseListeners = new Set<() => void>();
