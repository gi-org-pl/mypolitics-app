import { Button, Input } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";
import { useState } from "react";

import { isHttpsAddress } from "@/utils/url/isHttpsAddress";

import type { RichTextLinkFormProps } from "./RichTextLinkForm.types";

// The address of a link, under the toolbar. Only an https address is taken;
// a link already there can be removed. Escape closes it.
export const RichTextLinkForm = ({
  href,
  onSave,
  onRemove,
  onCancel,
}: RichTextLinkFormProps) => {
  const { t } = useLingui();
  const [address, setAddress] = useState(href);
  const [isRefused, setIsRefused] = useState(false);

  return (
    <form
      aria-label={t`Link`}
      className="flex flex-wrap items-start gap-2 border-b border-gi-ash px-3 py-2"
      onKeyDown={(event) => {
        if (event.key === "Escape") onCancel();
      }}
      onSubmit={(event) => {
        event.preventDefault();
        const value = address.trim();

        if (isHttpsAddress(value)) onSave(value);
        else setIsRefused(true);
      }}
    >
      <div className="min-w-0 flex-1">
        <Input
          aria-label={t`Adres linku`}
          placeholder="https://"
          value={address}
          isError={isRefused}
          errorText={
            isRefused
              ? t`Wpisz pełny adres zaczynający się od https://`
              : undefined
          }
          onChange={(value) => {
            setAddress(value);
            setIsRefused(false);
          }}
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
