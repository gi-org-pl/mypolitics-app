import { type RefObject, useCallback, useState } from "react";

import { downloadBlob } from "@/utils/file/downloadBlob";

interface CardDownload {
  isDownloading: boolean;
  hasDownloadFailed: boolean; // the last download gave no picture
  download: () => Promise<void>;
}

// Downloads a card that is on screen as a picture. The code that draws
// pictures is fetched with the first download, not with the quiz, and the
// picture is made in this browser: a result is not sent anywhere to be drawn.
export const useCardDownload = (
  cardRef: RefObject<HTMLElement | null>,
  fileName: string,
): CardDownload => {
  const [isDownloading, setIsDownloading] = useState(false);
  const [hasDownloadFailed, setHasDownloadFailed] = useState(false);

  const download = useCallback(async () => {
    if (!cardRef.current) return;

    setIsDownloading(true);
    setHasDownloadFailed(false);

    try {
      const { renderNodeToPng } = await import(
        "@/utils/node-image/renderNodeToPng"
      );

      downloadBlob(fileName, await renderNodeToPng(cardRef.current));
    } catch {
      setHasDownloadFailed(true);
    }

    setIsDownloading(false);
  }, [cardRef, fileName]);

  return { isDownloading, hasDownloadFailed, download };
};
