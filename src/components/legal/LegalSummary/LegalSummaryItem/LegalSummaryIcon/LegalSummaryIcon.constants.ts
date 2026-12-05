import type { LegalSummaryIconName } from "@/types/legal";

// The outlines of the icons of the summary, drawn on a 24 px grid with a
// 2 px round stroke, as the other line icons of the app.
export const LEGAL_SUMMARY_ICON_PATHS: Record<LegalSummaryIconName, string[]> =
  {
    data: [
      "M4 6c0 1.66 3.58 3 8 3s8-1.34 8-3-3.58-3-8-3-8 1.34-8 3Z",
      "M4 6v12c0 1.66 3.58 3 8 3s8-1.34 8-3V6",
      "M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3",
    ],
    purpose: [
      "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z",
      "M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z",
      "M12 12h.01",
    ],
    protection: [
      "M12 3 5 6v5c0 4.5 3 8.5 7 10 4-1.5 7-5.5 7-10V6l-7-3Z",
      "m9 12 2 2 4-4",
    ],
    time: ["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z", "M12 7v5l3 2"],
    recipients: [
      "M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
      "M3 20c0-3.31 2.69-6 6-6s6 2.69 6 6",
      "M16 5.13a3 3 0 0 1 0 5.74",
      "M21 20c0-2.6-1.66-4.81-4-5.65",
    ],
    rights: ["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z", "m8 12 3 3 5-6"],
    contact: [
      "M4.5 5h15A1.5 1.5 0 0 1 21 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5v-11A1.5 1.5 0 0 1 4.5 5Z",
      "m3 7 9 6 9-6",
    ],
    rules: ["M6 3h8l5 5v13H6V3Z", "M14 3v5h5", "M9 13h6", "M9 17h6"],
    forbidden: ["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z", "m5.6 5.6 12.8 12.8"],
    changes: [
      "M20 11a8 8 0 0 0-14.9-4",
      "M4 3v4h4",
      "M4 13a8 8 0 0 0 14.9 4",
      "M20 21v-4h-4",
    ],
    service: ["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z", "M12 11v5", "M12 8h.01"],
  };
