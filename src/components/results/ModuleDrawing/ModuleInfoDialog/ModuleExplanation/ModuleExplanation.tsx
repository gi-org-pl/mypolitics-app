import { ModuleIllustration } from "@/components/results/ModuleIllustration/ModuleIllustration";
import { INFO_DIALOG_TEXT_CLASS_NAME } from "@/constants/dialog";
import type { DrawnModuleType } from "@/types/results";

interface ModuleExplanationProps {
  id: string; // of the texts, which describe the dialog
  type: DrawnModuleType;
  explanation?: string; // what the glossary says of the type
  description?: string; // written by the quiz author: drawn as text, never as markup
}

// A module explained in words: a short illustration of how a module of its
// type works, what its type computes and how to read it, and under that the
// author's description with its line breaks kept.
export const ModuleExplanation = ({
  id,
  type,
  explanation,
  description,
}: ModuleExplanationProps) => (
  <div className="flex w-full min-w-0 flex-col gap-4">
    <div
      data-testid="module-info-illustration"
      className="w-full min-w-0 rounded-2xl bg-gi-light-gray p-4 empty:hidden"
    >
      <ModuleIllustration type={type} />
    </div>
    <div id={id} className="flex flex-col gap-3">
      {explanation && (
        <p className={INFO_DIALOG_TEXT_CLASS_NAME}>{explanation}</p>
      )}
      {description && (
        <p className={`${INFO_DIALOG_TEXT_CLASS_NAME} whitespace-pre-line`}>
          {description}
        </p>
      )}
    </div>
  </div>
);
