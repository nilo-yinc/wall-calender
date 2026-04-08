export type ItemKind = "event" | "task";

export type ItemStatus =
  | "todo"
  | "in_progress"
  | "completed"
  | "cancelled";

export type ItemPriority = "low" | "medium" | "high";

export type RepeatRule = "none" | "daily" | "weekly" | "monthly" | "yearly";

export interface CalendarItem {
  id: string;
  kind: ItemKind;
  title: string;
  description: string;
  assignee: string;
  location: string;
  startDate: string;
  endDate: string;
  startTime: string;
  endTime: string;
  allDay: boolean;
  reminderMinutes: number | null;
  repeat: RepeatRule;
  status: ItemStatus;
  priority: ItemPriority;
  createdAt: string;
  updatedAt: string;
}

export interface DayCell {
  date: Date;
  inCurrentMonth: boolean;
  isToday: boolean;
}

export interface MiniMonthData {
  label: string;
  monthDate: Date;
  weeks: Date[][];
}

export interface DayMeta {
  totalCount: number;
  taskCount: number;
  reminderCount: number;
}

