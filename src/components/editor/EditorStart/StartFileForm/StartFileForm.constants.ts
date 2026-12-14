import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import type { DraftImportError } from "@/types/draft-file";

const UNREADABLE = msg`To nie jest szkic quizu albo plik jest uszkodzony.`;

// Why a file or pasted text cannot become a draft. Storing errors do not
// happen before "Utwórz szkic"; they read as an unreadable file.
export const FILE_ERROR_MESSAGES: Record<DraftImportError, MessageDescriptor> =
  {
    "not-json": msg`To nie jest plik szkicu - wybierz plik .json zapisany w edytorze.`,
    "not-a-draft": UNREADABLE,
    "duplicate-id": UNREADABLE,
    version: UNREADABLE,
    "migration-failed": UNREADABLE,
    "newer-version": msg`Ten szkic zapisała nowsza wersja aplikacji. Odśwież stronę i spróbuj jeszcze raz.`,
    "not-found": UNREADABLE,
    conflict: UNREADABLE,
    "in-review": UNREADABLE,
    "not-in-review": UNREADABLE,
    storage: UNREADABLE,
    remote: UNREADABLE,
    "unsupported-language": UNREADABLE,
    "signed-out": UNREADABLE,
    "source-changed": UNREADABLE,
    "languages-changed": UNREADABLE,
    "in-use": UNREADABLE,
    "not-ready": UNREADABLE,
    "account-conflict": UNREADABLE,
  };

// The start of a draft file, as a hint of what to paste; code, not words.
export const DRAFT_TEXT_PLACEHOLDER = '{ "schemaVersion": 1, … }';
