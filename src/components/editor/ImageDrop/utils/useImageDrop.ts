import { type DragEvent, useState } from "react";

import { readImageSize } from "@/utils/file/readImageSize";

import type { ImageDropError, ImageDropProps } from "../ImageDrop.types";
import { checkImageFile } from "./checkImageFile";

// The state of the drop field: whether a file is dragged over it, and the
// error of the last file chosen or dropped. A file that passes the rules is
// handed on with its size.
export const useImageDrop = ({
  rules,
  onFile,
  readSize = readImageSize,
}: Pick<ImageDropProps, "rules" | "onFile" | "readSize">) => {
  const [isOver, setIsOver] = useState(false);
  const [error, setError] = useState<ImageDropError>();

  const take = async (file?: File) => {
    if (!file) return;

    const result = await checkImageFile(file, rules, readSize);

    if (result.ok) {
      setError(undefined);
      onFile(file, result.size);
    } else {
      setError(result.error);
    }
  };

  return {
    isOver,
    error,
    take,
    dragProps: {
      onDragOver: (event: DragEvent) => {
        event.preventDefault();
        setIsOver(true);
      },
      // Moving over the field's own icon and texts is not leaving it.
      onDragLeave: (event: DragEvent) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null))
          setIsOver(false);
      },
      onDrop: (event: DragEvent) => {
        event.preventDefault();
        setIsOver(false);
        void take(event.dataTransfer.files[0]);
      },
    },
  };
};
