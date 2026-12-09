import { useId } from "react";

import { QUIZ_LANDING_CONTAINER_CLASS_NAME } from "@/constants/quiz-landing";

import type { DownloadListProps } from "./DownloadList.types";
import { DownloadListRow } from "./DownloadListRow/DownloadListRow";

// The files of the guide page as rows between hairlines, on white, each one
// link to its file. Nothing while no file is uploaded.
export const DownloadList = ({ heading, files }: DownloadListProps) => {
  const headingId = useId();

  if (files.length === 0) return null;

  return (
    <section
      aria-labelledby={headingId}
      className="w-full bg-white py-12 md:py-16"
    >
      <div
        className={`${QUIZ_LANDING_CONTAINER_CLASS_NAME} flex flex-col gap-6 md:gap-8`}
      >
        <h2
          id={headingId}
          className="font-(family-name:--font-family-poppins) text-[28px] leading-9 font-bold text-gi-primary md:text-[40px] md:leading-12"
        >
          {heading}
        </h2>
        <ul className="flex flex-col border-t border-gi-primary/10">
          {files.map((file) => (
            <DownloadListRow key={file.id} file={file} />
          ))}
        </ul>
      </div>
    </section>
  );
};
