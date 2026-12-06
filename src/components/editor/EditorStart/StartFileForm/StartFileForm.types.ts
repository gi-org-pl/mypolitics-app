import type { DraftImportError } from "@/types/draft-file";

export interface StartFileFormProps {
  text: string;
  fileName: string; // the file the text was read from; empty for pasted text
  error?: DraftImportError; // why the text is not a draft
  onChange: (file: { text: string; name: string }) => void;
}
