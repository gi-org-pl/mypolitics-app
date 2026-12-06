import { useState } from "react";

import { EDITOR_LOCAL_NOTICE_STORAGE_KEY } from "@/constants/editor";
import { getSafeSessionStorage } from "@/utils/storage/getSafeSessionStorage";

const CLOSED = "1";

// Whether the notice about drafts kept in this browser is shown: until it is
// closed, and then not again in this tab's session. Without a storage it
// stays closed for as long as the page is open.
export const useLocalNotice = (): [boolean, () => void] => {
  const [isOpen, setIsOpen] = useState(
    () =>
      getSafeSessionStorage()?.getItem(EDITOR_LOCAL_NOTICE_STORAGE_KEY) !==
      CLOSED,
  );

  const close = () => {
    getSafeSessionStorage()?.setItem(EDITOR_LOCAL_NOTICE_STORAGE_KEY, CLOSED);
    setIsOpen(false);
  };

  return [isOpen, close];
};
