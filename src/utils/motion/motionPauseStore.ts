// What the stop-motion button and the code that obeys it share on this page:
// who is told when the person chooses (the storage event comes from other
// tabs only), and the choice itself where the browser did not take it into
// its storage, so the button still works until the page is left.
export const motionPauseStore: {
  listeners: Set<() => void>;
  unsaved?: boolean;
} = { listeners: new Set() };
