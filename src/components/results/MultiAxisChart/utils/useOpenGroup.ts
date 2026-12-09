import { type RefObject, useEffect, useRef, useState } from "react";

import { useScrollAnchor } from "@/utils/scroll/useScrollAnchor";
import { queryLive } from "@/utils/transition/queryLive";

import type { AxisGroup } from "../MultiAxisChart.types";
import { getGroupMotionId } from "./getGroupMotionId";

export interface OpenGroupState {
  openGroup?: AxisGroup;
  bodyRef: RefObject<HTMLDivElement | null>;
  openGroupById: (groupId: string) => void;
  closeGroup: () => void;
  setCloseControlFocused: (isFocused: boolean) => void;
}

const getHeading = (body: HTMLElement | null, groupId: string | null) =>
  groupId === null
    ? null
    : queryLive(body, `[data-motion-id="${getGroupMotionId(groupId)}"]`);

// Which group of axes is open, with the focus and the scroll kept where the
// visitor is across the change: opening a group keeps its heading in view
// (it travels to the top of the card, or the page is scrolled so it stays
// put when the top of the card is out of sight); closing it keeps the
// control of that group in view. The list that is leaving stays on the page
// for a moment (`MotionSwap`), so only live controls are taken.
export const useOpenGroup = (groups: AxisGroup[]): OpenGroupState => {
  const [openGroupId, setOpenGroupId] = useState<string | null>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const returnGroupIdRef = useRef<string | null>(null);
  const shouldMoveFocusRef = useRef(false);
  const isCloseControlFocusedRef = useRef(false);
  const holdScroll = useScrollAnchor();

  const openGroup =
    openGroupId === null
      ? undefined
      : groups.find(
          (group) => group.axes[0].id === openGroupId && group.axes.length > 1,
        );
  const isOpen = openGroup !== undefined;
  const isOpenGroupGone = openGroupId !== null && !isOpen;

  useEffect(() => {
    if (isOpenGroupGone) setOpenGroupId(null);
  }, [isOpenGroupGone]);

  useEffect(() => {
    const shouldMoveFocus =
      shouldMoveFocusRef.current ||
      (!isOpen && isCloseControlFocusedRef.current);

    shouldMoveFocusRef.current = false;
    isCloseControlFocusedRef.current = false;

    const body = bodyRef.current;

    if (!shouldMoveFocus || !body) return;

    const controls = Array.from(body.querySelectorAll("button")).filter(
      (control) => !control.closest("[inert]"),
    );
    const target =
      controls.find(
        (control) => control.dataset.groupId === returnGroupIdRef.current,
      ) ??
      controls[0] ??
      body;

    target.focus({ preventScroll: true });
  }, [isOpen]);

  return {
    openGroup,
    bodyRef,
    openGroupById: (groupId) => {
      const body = bodyRef.current;

      returnGroupIdRef.current = groupId;
      shouldMoveFocusRef.current = true;
      holdScroll(getHeading(body, groupId), () => getHeading(body, groupId));
      setOpenGroupId(groupId);
    },
    closeGroup: () => {
      const body = bodyRef.current;
      const groupId = returnGroupIdRef.current;

      shouldMoveFocusRef.current = true;
      holdScroll(queryLive(body, "[data-group-close]"), () =>
        queryLive(body, `button[data-group-id="${groupId}"]`),
      );
      setOpenGroupId(null);
    },
    setCloseControlFocused: (isFocused) => {
      isCloseControlFocusedRef.current = isFocused;
    },
  };
};
