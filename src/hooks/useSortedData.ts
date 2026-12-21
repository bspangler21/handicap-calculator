import { DEFAULT_SORT_ORDER } from "@/lib/constants";
import { sortData } from "@/lib/utils";
import type { SortOrder } from "@/types/sort";
import { useMemo, useState } from "react";

export function useSortedData<T, K extends keyof T>(data: T[], defaultSortKey: K) {
  const [sortKey, setSortKey] = useState<K>(defaultSortKey);
  const [sortOrder, setSortOrder] = useState<SortOrder>(DEFAULT_SORT_ORDER);
  const sorted = useMemo(() => sortData(data, sortKey, sortOrder), [data, sortKey, sortOrder]);
  return { sortKey, setSortKey, sortOrder, setSortOrder, sorted };
}
