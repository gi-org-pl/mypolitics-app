import type { HomeEditorExampleId } from "@/types/home-editor-example";

// The value of an example's tab. No two tabs of a page may share one, and the
// home page has other tabs, so it carries the name of its section.
export const toTabValue = (id: HomeEditorExampleId) => `home-editor-${id}`;
