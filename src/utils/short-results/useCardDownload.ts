import { useCallback, useState } from "react";

import { sendFileDownloaded } from "@/utils/analytics/sendFileDownloaded";
import { downloadBlob } from "@/utils/file/downloadBlob";

interface CardDownload {
  isDownloading: boolean;
  hasDownloadFailed: boolean; // the last download gave no picture
  download: () => Promise<void>;
}

// Downloads the short results card as a picture, drawn when it is asked for.
// The picture is made in this browser: a result is not sent anywhere to be
// drawn.
export const useCardDownload = (
  drawCard: () => Promise<Blob>, // keep it stable between renders
  fileName: string,
): CardDownload => {
  const [isDownloading, setIsDownloading] = useState(false);
  const [hasDownloadFailed, setHasDownloadFailed] = useState(false);

  const download = useCallback(async () => {
    setIsDownloading(true);
    setHasDownloadFailed(false);

    try {
      downloadBlob(fileName, await drawCard());
      sendFileDownloaded("result-picture");
    } catch {
      setHasDownloadFailed(true);
    }

    setIsDownloading(false);
  }, [drawCard, fileName]);

  return { isDownloading, hasDownloadFailed, download };
};
