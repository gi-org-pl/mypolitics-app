import { useCallback, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router";

import { DEBUG_ON, DEBUG_PARAM, DEBUG_STORAGE_KEY } from "@/constants/debug";
import { getSafeSessionStorage } from "@/utils/storage/getSafeSessionStorage";

import { readDebugMode } from "./readDebugMode";

interface DebugMode {
  isActive: boolean;
  turnOff: () => void; // replaces the address with one that turns the mode off
}

// The debug mode of the current address. A parameter in the address is
// written to the tab's storage, so the mode outlives the address; turning it
// off puts the off value into the address, which every reader of the mode
// sees at once.
//
// The mode is off on the first render and read after mount: a page written to
// HTML at build time (the legal documents) is rendered first without the
// address's parameters or the tab's storage, and the first render in the
// browser has to match it.
export const useDebugMode = (): DebugMode => {
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();
  const [isMounted, setIsMounted] = useState(false);
  const isRequested = readDebugMode(search, getSafeSessionStorage());
  const hasParam = new URLSearchParams(search).has(DEBUG_PARAM);

  useEffect(() => setIsMounted(true), []);

  useEffect(() => {
    if (!hasParam) return;

    const storage = getSafeSessionStorage();

    if (isRequested) {
      storage?.setItem(DEBUG_STORAGE_KEY, DEBUG_ON);
    } else {
      storage?.removeItem(DEBUG_STORAGE_KEY);
    }
  }, [hasParam, isRequested]);

  const turnOff = useCallback(() => {
    const params = new URLSearchParams(search);

    params.set(DEBUG_PARAM, "0");
    getSafeSessionStorage()?.removeItem(DEBUG_STORAGE_KEY);
    navigate({ pathname, search: params.toString(), hash }, { replace: true });
  }, [hash, navigate, pathname, search]);

  return { isActive: isMounted && isRequested, turnOff };
};
