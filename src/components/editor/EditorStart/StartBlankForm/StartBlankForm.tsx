import { Trans } from "@lingui/react/macro";

import { StartTitleField } from "../StartTitleField/StartTitleField";
import type { StartBlankFormProps } from "./StartBlankForm.types";

// "Samodzielnie": the title, and what the author will see after creating.
export const StartBlankForm = ({
  title,
  onTitleChange,
}: StartBlankFormProps) => (
  <>
    <StartTitleField value={title} onChange={onTitleChange} />
    <p className="text-sm leading-5 text-gi-primary/70">
      <Trans>
        Po utworzeniu zobaczysz pusty quiz. Każda zakładka podpowie pierwszy
        krok.
      </Trans>
    </p>
  </>
);
