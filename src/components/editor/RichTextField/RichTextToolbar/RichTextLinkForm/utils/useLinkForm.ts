import { type FormEvent, useState } from "react";

import { isHttpsAddress } from "@/utils/url/isHttpsAddress";

// The address being typed and whether the last one was refused. Only a whole
// https address is saved; typing again clears the refusal.
export const useLinkForm = (href: string, onSave: (href: string) => void) => {
  const [address, setAddress] = useState(href);
  const [isRefused, setIsRefused] = useState(false);

  return {
    address,
    isRefused,
    change: (value: string) => {
      setAddress(value);
      setIsRefused(false);
    },
    submit: (event: FormEvent) => {
      event.preventDefault();
      const value = address.trim();

      if (isHttpsAddress(value)) onSave(value);
      else setIsRefused(true);
    },
  };
};
