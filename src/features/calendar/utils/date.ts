import {
  addDays,
  differenceInCalendarDays,
  differenceInCalendarMonths,
  differenceInCalendarYears,
  eachDayOfInterval,
  endOfDay,
  endOfMonth,
  endOfWeek,
  isAfter,
  isBefore,
  isSameMonth,
  parseISO,
  startOfDay,
  startOfMonth,
  startOfWeek,
} from "date-fns";

import { WEEK_OPTIONS } from "@/features/calendar/constants";
import type { CalendarItem } from "@/features/calendar/types";

export const getMonthMatrix = (monthDate: Date): Date[][] => {
  const monthStart = startOfMonth(monthDate);
  const monthEnd = endOfMonth(monthDate);
  const visibleStart = startOfWeek(monthStart, WEEK_OPTIONS);
  const visibleEnd = endOfWeek(monthEnd, WEEK_OPTIONS);
  const days = eachDayOfInterval({ start: visibleStart, end: visibleEnd });

  const weeks: Date[][] = [];
  for (let index = 0; index < days.length; index += 7) {
    weeks.push(days.slice(index, index + 7));
  }

  return weeks;
};

export const normalizeRange = (a: Date, b: Date): [Date, Date] =>
  isAfter(a, b) ? [b, a] : [a, b];

export const composeDateTime = (
  dateIso: string,
  time: string,
  fallbackTime: string,
): Date => {
  const safeTime = time || fallbackTime;
  return new Date(`${dateIso}T${safeTime}:00`);
};

export const getEventStartAt = (item: CalendarItem): Date => {
  if (item.allDay) {
    return composeDateTime(item.startDate, "09:00", "09:00");
  }

  return composeDateTime(item.startDate, item.startTime, "09:00");
};

export const getEventEndAt = (item: CalendarItem): Date => {
  if (item.allDay) {
    return composeDateTime(item.endDate, "17:00", "17:00");
  }

  return composeDateTime(item.endDate, item.endTime, item.startTime || "10:00");
};

export const occursOnDate = (item: CalendarItem, date: Date): boolean => {
  const day = startOfDay(date);
  const start = startOfDay(parseISO(item.startDate));
  const end = endOfDay(parseISO(item.endDate));

  if (isBefore(day, start) || isAfter(day, end)) {
    return false;
  }

  if (item.repeat === "none") {
    return !isBefore(day, start) && !isAfter(day, endOfDay(parseISO(item.endDate)));
  }

  if (item.repeat === "daily") {
    return true;
  }

  if (item.repeat === "weekly") {
    const dayDelta = differenceInCalendarDays(day, start);
    return dayDelta >= 0 && dayDelta % 7 === 0;
  }

  if (item.repeat === "monthly") {
    const monthDelta = differenceInCalendarMonths(day, start);
    return monthDelta >= 0 && day.getDate() === start.getDate();
  }

  if (item.repeat === "yearly") {
    const yearDelta = differenceInCalendarYears(day, start);
    return (
      yearDelta >= 0 &&
      day.getDate() === start.getDate() &&
      day.getMonth() === start.getMonth()
    );
  }

  return false;
};

export const itemOccursInInterval = (
  item: CalendarItem,
  from: Date,
  to: Date,
): boolean => {
  const [start, end] = normalizeRange(startOfDay(from), startOfDay(to));
  const days = eachDayOfInterval({ start, end });
  return days.some((day) => occursOnDate(item, day));
};

export const formatRangeKey = (start: Date, end: Date): string => {
  const [safeStart, safeEnd] = normalizeRange(start, end);
  const asIso = (d: Date) =>
    `${d.getFullYear()}-${`${d.getMonth() + 1}`.padStart(2, "0")}-${`${d.getDate()}`.padStart(2, "0")}`;

  return `${asIso(safeStart)}__${asIso(safeEnd)}`;
};

export const formatDateForInput = (date: Date): string => {
  const yyyy = `${date.getFullYear()}`;
  const mm = `${date.getMonth() + 1}`.padStart(2, "0");
  const dd = `${date.getDate()}`.padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
};

export const getNeighborRangeState = (
  date: Date,
  isInRange: (day: Date) => boolean,
): { leftOpen: boolean; rightOpen: boolean } => {
  const leftOpen = isInRange(addDays(date, -1));
  const rightOpen = isInRange(addDays(date, 1));

  return { leftOpen, rightOpen };
};

export const monthContainsDate = (month: Date, date: Date): boolean =>
  isSameMonth(month, date);
