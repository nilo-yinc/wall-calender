import type { CalendarItem } from "@/features/calendar/types";

const NOTE_PREFIX = "wall-calendar-note:";
const ITEM_STORAGE_KEY = "wall-calendar-items:v1";

export interface StoredRangeNote {
  key: string;
  value: string;
  updatedAt: string;
}

const canUseStorage = (): boolean =>
  typeof window !== "undefined" && typeof window.localStorage !== "undefined";

const getNoteStorageKey = (rangeKey: string): string => `${NOTE_PREFIX}${rangeKey}`;

export const getRangeNote = (rangeKey: string | null): string => {
  if (!rangeKey || !canUseStorage()) {
    return "";
  }

  try {
    const raw = window.localStorage.getItem(getNoteStorageKey(rangeKey));
    if (!raw) {
      return "";
    }

    const parsed = JSON.parse(raw) as StoredRangeNote;
    return parsed.value ?? "";
  } catch {
    return "";
  }
};

export const saveRangeNote = (rangeKey: string | null, value: string): void => {
  if (!rangeKey || !canUseStorage()) {
    return;
  }

  const payload: StoredRangeNote = {
    key: rangeKey,
    value,
    updatedAt: new Date().toISOString(),
  };

  window.localStorage.setItem(getNoteStorageKey(rangeKey), JSON.stringify(payload));
};

export const removeRangeNote = (rangeKey: string | null): void => {
  if (!rangeKey || !canUseStorage()) {
    return;
  }

  window.localStorage.removeItem(getNoteStorageKey(rangeKey));
};

export const getCalendarItems = (): CalendarItem[] => {
  if (!canUseStorage()) {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(ITEM_STORAGE_KEY);
    if (!raw) {
      return [];
    }

    const parsed = JSON.parse(raw) as CalendarItem[];
    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter((item) => item && typeof item.id === "string");
  } catch {
    return [];
  }
};

export const saveCalendarItems = (items: CalendarItem[]): void => {
  if (!canUseStorage()) {
    return;
  }

  window.localStorage.setItem(ITEM_STORAGE_KEY, JSON.stringify(items));
};

