"use client";

import { useEffect, useMemo, useState } from "react";
import {
  addMonths,
  endOfMonth,
  format,
  isAfter,
  isBefore,
  isSameDay,
  isSameMonth,
  isToday,
  parseISO,
  startOfMonth,
} from "date-fns";

import {
  getCalendarItems,
  saveCalendarItems,
} from "@/features/calendar/services/storage";
import type {
  CalendarItem,
  DayCell,
  DayMeta,
  MiniMonthData,
} from "@/features/calendar/types";
import {
  formatDateForInput,
  formatRangeKey,
  getEventStartAt,
  getMonthMatrix,
  itemOccursInInterval,
  normalizeRange,
  occursOnDate,
} from "@/features/calendar/utils/date";

export interface CalendarItemInput {
  id?: string;
  title: string;
  kind: CalendarItem["kind"];
  description: string;
  assignee: string;
  location: string;
  startDate: string;
  endDate: string;
  startTime: string;
  endTime: string;
  allDay: boolean;
  reminderMinutes: number | null;
  repeat: CalendarItem["repeat"];
  status: CalendarItem["status"];
  priority: CalendarItem["priority"];
}

export interface UseCalendarWorkspaceResult {
  currentMonthLabel: string;
  visibleMonth: Date;
  monthKey: string;
  direction: number;
  weeks: DayCell[][];
  prevMini: MiniMonthData;
  nextMini: MiniMonthData;
  rangeStart: Date | null;
  rangeEnd: Date | null;
  rangeLabel: string;
  rangeKey: string | null;
  hasCommittedRange: boolean;
  hasSelection: boolean;
  selectedItems: CalendarItem[];
  upcomingReminders: CalendarItem[];
  monthItemsCount: number;
  goToPreviousMonth: () => void;
  goToNextMonth: () => void;
  selectDate: (date: Date) => void;
  isInRange: (date: Date) => boolean;
  isRangeStart: (date: Date) => boolean;
  isRangeEnd: (date: Date) => boolean;
  getDayMeta: (date: Date) => DayMeta;
  createOrUpdateItem: (input: CalendarItemInput) => void;
  deleteItem: (id: string) => void;
  resetSelection: () => void;
  getDefaultItemDraft: () => CalendarItemInput;
}

const defaultStartTime = "09:00";
const defaultEndTime = "10:00";

export const useCalendarWorkspace = (): UseCalendarWorkspaceResult => {
  const [visibleMonth, setVisibleMonth] = useState<Date>(startOfMonth(new Date()));
  const [direction, setDirection] = useState(1);
  const [rangeStart, setRangeStart] = useState<Date | null>(null);
  const [rangeEnd, setRangeEnd] = useState<Date | null>(null);
  const [items, setItems] = useState<CalendarItem[]>(() => getCalendarItems());

  useEffect(() => {
    saveCalendarItems(items);
  }, [items]);

  const goToPreviousMonth = (): void => {
    setDirection(-1);
    setVisibleMonth((prev) => addMonths(prev, -1));
  };

  const goToNextMonth = (): void => {
    setDirection(1);
    setVisibleMonth((prev) => addMonths(prev, 1));
  };

  const selectDate = (date: Date): void => {
    if (!rangeStart || (rangeStart && rangeEnd)) {
      setRangeStart(date);
      setRangeEnd(null);
      return;
    }

    const [start, end] = normalizeRange(rangeStart, date);
    setRangeStart(start);
    setRangeEnd(end);
  };

  const normalizedRange = useMemo(() => {
    if (!rangeStart || !rangeEnd) {
      return null;
    }

    const [start, end] = normalizeRange(rangeStart, rangeEnd);
    return { start, end };
  }, [rangeEnd, rangeStart]);

  const hasCommittedRange = Boolean(normalizedRange);

  const isInRange = (date: Date): boolean => {
    if (!normalizedRange) {
      return false;
    }

    const { start, end } = normalizedRange;
    return (
      isSameDay(date, start) ||
      isSameDay(date, end) ||
      (isAfter(date, start) && isBefore(date, end))
    );
  };

  const isRangeStart = (date: Date): boolean =>
    Boolean(normalizedRange && isSameDay(date, normalizedRange.start));

  const isRangeEnd = (date: Date): boolean =>
    Boolean(normalizedRange && isSameDay(date, normalizedRange.end));

  const weeks = useMemo<DayCell[][]>(() => {
    return getMonthMatrix(visibleMonth).map((week) =>
      week.map((date) => ({
        date,
        inCurrentMonth: isSameMonth(date, visibleMonth),
        isToday: isToday(date),
      })),
    );
  }, [visibleMonth]);

  const prevMini = useMemo<MiniMonthData>(() => {
    const prevMonth = addMonths(visibleMonth, -1);
    return {
      label: format(prevMonth, "MMM yyyy"),
      monthDate: prevMonth,
      weeks: getMonthMatrix(prevMonth),
    };
  }, [visibleMonth]);

  const nextMini = useMemo<MiniMonthData>(() => {
    const nextMonth = addMonths(visibleMonth, 1);
    return {
      label: format(nextMonth, "MMM yyyy"),
      monthDate: nextMonth,
      weeks: getMonthMatrix(nextMonth),
    };
  }, [visibleMonth]);

  const rangeLabel = normalizedRange
    ? `${format(normalizedRange.start, "MMM d, yyyy")} - ${format(normalizedRange.end, "MMM d, yyyy")}`
    : "Select a start and end day for range notes or planning.";

  const rangeKey = normalizedRange
    ? formatRangeKey(normalizedRange.start, normalizedRange.end)
    : null;

  const monthKey = format(visibleMonth, "yyyy-MM");

  const selectedItems = useMemo(() => {
    const selected = (() => {
      if (normalizedRange) {
        return items.filter((item) =>
          itemOccursInInterval(item, normalizedRange.start, normalizedRange.end),
        );
      }

      if (rangeStart) {
        return items.filter((item) => occursOnDate(item, rangeStart));
      }

      return [];
    })();

    return [...selected].sort(
      (a, b) => getEventStartAt(a).getTime() - getEventStartAt(b).getTime(),
    );
  }, [items, normalizedRange, rangeStart]);

  const upcomingReminders = useMemo(() => {
    const now = new Date();
    const horizon = addMonths(now, 1);

    return items
      .filter((item) => item.reminderMinutes !== null)
      .filter((item) => {
        const reminderAt = new Date(
          getEventStartAt(item).getTime() - (item.reminderMinutes ?? 0) * 60_000,
        );
        return reminderAt >= now && reminderAt <= horizon;
      })
      .sort((a, b) => getEventStartAt(a).getTime() - getEventStartAt(b).getTime())
      .slice(0, 8);
  }, [items]);

  const monthItemsCount = useMemo(
    () =>
      items.filter((item) =>
        itemOccursInInterval(
          item,
          startOfMonth(visibleMonth),
          endOfMonth(visibleMonth),
        ),
      ).length,
    [items, visibleMonth],
  );

  const createOrUpdateItem = (input: CalendarItemInput): void => {
    const nowIso = new Date().toISOString();
    const safeStart = parseISO(input.startDate);
    const safeEnd = parseISO(input.endDate);
    const [startDate, endDate] = isAfter(safeStart, safeEnd)
      ? [input.endDate, input.startDate]
      : [input.startDate, input.endDate];

    if (input.id) {
      setItems((previous) =>
        previous.map((item) =>
          item.id === input.id
            ? {
                ...item,
                ...input,
                startDate,
                endDate,
                updatedAt: nowIso,
              }
            : item,
        ),
      );
      return;
    }

    const newItem: CalendarItem = {
      id: crypto.randomUUID(),
      kind: input.kind,
      title: input.title,
      description: input.description,
      assignee: input.assignee,
      location: input.location,
      startDate,
      endDate,
      startTime: input.startTime || defaultStartTime,
      endTime: input.endTime || defaultEndTime,
      allDay: input.allDay,
      reminderMinutes: input.reminderMinutes,
      repeat: input.repeat,
      status: input.status,
      priority: input.priority,
      createdAt: nowIso,
      updatedAt: nowIso,
    };

    setItems((previous) => [newItem, ...previous]);
  };

  const deleteItem = (id: string): void => {
    setItems((previous) => previous.filter((item) => item.id !== id));
  };

  const getDayMeta = (date: Date): DayMeta => {
    let totalCount = 0;
    let taskCount = 0;
    let reminderCount = 0;

    items.forEach((item) => {
      if (!occursOnDate(item, date)) {
        return;
      }

      totalCount += 1;
      if (item.kind === "task") {
        taskCount += 1;
      }
      if (item.reminderMinutes !== null) {
        reminderCount += 1;
      }
    });

    return { totalCount, taskCount, reminderCount };
  };

  const resetSelection = (): void => {
    setRangeStart(null);
    setRangeEnd(null);
  };

  const getDefaultItemDraft = (): CalendarItemInput => {
    const baseDate = normalizedRange?.start ?? rangeStart ?? new Date();
    const inputDate = formatDateForInput(baseDate);

    return {
      title: "",
      kind: "event",
      description: "",
      assignee: "",
      location: "",
      startDate: inputDate,
      endDate: normalizedRange ? formatDateForInput(normalizedRange.end) : inputDate,
      startTime: defaultStartTime,
      endTime: defaultEndTime,
      allDay: true,
      reminderMinutes: null,
      repeat: "none",
      status: "todo",
      priority: "medium",
    };
  };

  return {
    currentMonthLabel: format(visibleMonth, "MMMM yyyy"),
    visibleMonth,
    monthKey,
    direction,
    weeks,
    prevMini,
    nextMini,
    rangeStart,
    rangeEnd,
    rangeLabel,
    rangeKey,
    hasCommittedRange,
    hasSelection: Boolean(rangeStart),
    selectedItems,
    upcomingReminders,
    monthItemsCount,
    goToPreviousMonth,
    goToNextMonth,
    selectDate,
    isInRange,
    isRangeStart,
    isRangeEnd,
    getDayMeta,
    createOrUpdateItem,
    deleteItem,
    resetSelection,
    getDefaultItemDraft,
  };
};
