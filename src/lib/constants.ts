import type { SortKey, SortOrder } from "@/types/sort";

export const COLUMN_HEADERS = ["Date", "Course Name", "Course Rating", "Slope Rating", "Score"];

export const CSV_HEADERS = [...COLUMN_HEADERS, "9 Hole"];

export const DEFAULT_SORT_KEY: SortKey = "date";
export const DEFAULT_SORT_ORDER: SortOrder = "asc";

export const ENTRY_STORAGE_KEY = "handicap-entries";
