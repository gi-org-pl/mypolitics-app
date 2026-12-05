import { createContext } from "react";

import type { EditorDraftValue } from "@/types/editor";

export const EditorDraftContext = createContext<EditorDraftValue | null>(null);
