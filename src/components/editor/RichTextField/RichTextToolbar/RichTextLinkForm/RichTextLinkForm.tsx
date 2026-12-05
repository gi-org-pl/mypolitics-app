import { Button, Input } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";

import { FADE_IN_CLASS_NAME } from "@/constants/motion";

import type { RichTextLinkFormProps } from "./RichTextLinkForm.types";
import { useLinkForm } from "./utils/useLinkForm";

// The address of a link, under the toolbar. Only an https address is taken;
// a link already there can be removed. Escape closes it.
export const RichTextLinkForm = ({
  href,
  onSave,
  onRemove,
  onCancel,
}: RichTextLinkFormProps) => {
  const { t } = useLingui();
  const form = useLinkForm(href, onSave);

  return (
    <form
      aria-label={t`Link`}
      className={`flex flex-wrap items-start gap-2 border-b border-gi-ash px-3 py-2 ${FADE_IN_CLASS_NAME}`}
      onKeyDown={(event) => {
        if (event.key === "Escape") onCancel();
      }}
      onSubmit={form.submit}
    >
      <div className="min-w-0 flex-1">
        <Input
          aria-label={t`Adres linku`}
          placeholder="https://"
          value={form.address}
          isError={form.isRefused}
          errorText={
            form.isRefused
              ? t`Wpisz pełny adres zaczynający się od https://`
              : undefined
          }
          onChange={form.change}
        />
      </div>
      <Button type="primary" variant="primary" size="small" htmlType="submit">
        {t`Zapisz`}
      </Button>
      {href && (
        <Button type="ghost" variant="primary" size="small" onClick={onRemove}>
          {t`Usuń link`}
        </Button>
      )}
    </form>
  );
};
