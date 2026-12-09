// The id the heading of a group carries in the list and in the open group,
// so that it travels from one place to the other (`MotionSwap`).
export const getGroupMotionId = (groupId: string): string => `group-${groupId}`;
