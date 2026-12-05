import { useCallback, useEffect, useState } from "react";

interface LogoPlay {
  playId?: string; // what the header logo is handed: a new value plays it
  replay: () => void; // plays it once more: the pointer entered the logo, or it got the focus
}

// When the logo of the header plays: on the first visit of a view
// (`visitId`), and once more every time the pointer enters the logo or the
// focus reaches it. Each of these is a new id; staying over the logo, or a
// later view that is not a first visit, hands no new one, so the logo plays
// once per entry and never in a loop. Whether it can move at all is the
// logo's to decide (reduced motion, an animation already running).
export const useLogoPlayId = (visitId?: string): LogoPlay => {
  const [playId, setPlayId] = useState(visitId);
  const [replays, setReplays] = useState(0);

  useEffect(() => {
    if (visitId !== undefined) setPlayId(visitId);
  }, [visitId]);

  useEffect(() => {
    if (replays > 0) setPlayId(`replay-${replays}`);
  }, [replays]);

  const replay = useCallback(() => setReplays((count) => count + 1), []);

  return { playId, replay };
};
