import { format, isSameMonth } from "date-fns";

import { weekdayShort } from "@/features/calendar/constants";
import type {
  DayCell,
  DayMeta,
  MiniMonthData,
} from "@/features/calendar/types";
import { getNeighborRangeState } from "@/features/calendar/utils/date";

export interface CalendarGridProps {
  readonly weeks: DayCell[][];
  readonly prevMini: MiniMonthData;
  readonly nextMini: MiniMonthData;
  readonly onSelectDate: (date: Date) => void;
  readonly isInRange: (date: Date) => boolean;
  readonly isRangeStart: (date: Date) => boolean;
  readonly isRangeEnd: (date: Date) => boolean;
  readonly getDayMeta: (date: Date) => DayMeta;
}

const MiniCalendar = ({
  month,
  tint,
}: Readonly<{ month: MiniMonthData; tint: string }>) => {
  return (
    <article
      className={`rounded-2xl border border-[#c6ad88] ${tint} p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.82)]`}
    >
      <h3 className="mb-2 text-center text-[10px] tracking-[0.2em] text-[#52381d] uppercase">
        {month.label}
      </h3>
      <div className="grid grid-cols-7 gap-1 text-center text-[9px] text-[#6f5534]">
        {weekdayShort.map((day) => (
          <span key={`${month.label}-${day}`}>{day[0]}</span>
        ))}
      </div>
      <div className="mt-1 space-y-1">
        {month.weeks.map((week, weekIndex) => (
          <div key={`${month.label}-mini-week-${weekIndex}`} className="grid grid-cols-7 gap-1">
            {week.map((day) => (
              <span
                key={`${month.label}-${day.toISOString()}`}
                className={`rounded-md py-0.5 text-center text-[10px] ${
                  isSameMonth(day, month.monthDate) ? "text-[#4f3b24]" : "text-[#9f8b73]"
                }`}
              >
                {format(day, "d")}
              </span>
            ))}
          </div>
        ))}
      </div>
    </article>
  );
};

export const CalendarGrid = ({
  weeks,
  prevMini,
  nextMini,
  onSelectDate,
  isInRange,
  isRangeStart,
  isRangeEnd,
  getDayMeta,
}: Readonly<CalendarGridProps>) => {
  return (
    <section className="grid gap-3 px-4 py-4 sm:px-5 sm:py-5 lg:grid-cols-[112px_1fr_112px] lg:gap-2.5">
      <MiniCalendar month={prevMini} tint="bg-[#f7efe2]/97" />

      <div className="rounded-2xl border border-[#bfa47d] bg-[linear-gradient(180deg,#fcf9f3_0%,#f6eee1_100%)] p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.88)] sm:p-4">
        <div className="mb-1.5 grid grid-cols-7 gap-1">
          {weekdayShort.map((day) => (
            <span
              key={`weekday-${day}`}
              className="rounded-md border border-[#dfcfb3] bg-[#efe0c6] py-1.5 text-center text-[10px] tracking-[0.12em] text-[#4f3418] uppercase sm:text-xs"
            >
              {day}
            </span>
          ))}
        </div>

        <div className="space-y-1">
          {weeks.map((week, weekIndex) => (
            <div key={`week-${weekIndex}`} className="grid grid-cols-7 gap-1">
              {week.map((dayCell) => {
                const inRange = isInRange(dayCell.date);
                const atStart = isRangeStart(dayCell.date);
                const atEnd = isRangeEnd(dayCell.date);
                const { leftOpen, rightOpen } = getNeighborRangeState(dayCell.date, isInRange);
                const meta = getDayMeta(dayCell.date);

                return (
                  <button
                    key={dayCell.date.toISOString()}
                    type="button"
                    onClick={() => onSelectDate(dayCell.date)}
                    className="group relative h-11 rounded-xl text-sm transition sm:h-12"
                  >
                    <span
                      className={`absolute inset-y-[4px] ${
                        inRange
                          ? [
                              "bg-[linear-gradient(180deg,#d5aa61_0%,#b57b2a_100%)]",
                              "shadow-[inset_0_1px_0_rgba(255,255,255,0.48),0_4px_12px_rgba(84,50,8,0.28)]",
                              leftOpen ? "left-0" : "left-1",
                              rightOpen ? "right-0" : "right-1",
                              atStart || !leftOpen ? "rounded-l-2xl" : "rounded-l-md",
                              atEnd || !rightOpen ? "rounded-r-2xl" : "rounded-r-md",
                            ].join(" ")
                          : "left-1 right-1 rounded-2xl bg-transparent"
                      }`}
                    />

                    <span
                      className={`relative z-10 inline-flex h-full w-full flex-col items-center justify-center rounded-xl border ${
                        dayCell.isToday
                          ? "border-[#94652e] bg-[#fff3dd] text-[#543515] font-semibold"
                          : "border-[#e1d1b6] bg-[#fffdfa] shadow-[inset_0_1px_0_rgba(255,255,255,0.95)]"
                      } ${
                        dayCell.inCurrentMonth ? "text-[#3f2e1b]" : "text-[#95826d]"
                      } group-hover:border-[#a56d26] group-hover:bg-[#fff4e2]`}
                    >
                      <span>{format(dayCell.date, "d")}</span>
                      {meta.totalCount > 0 ? (
                        <span className="mt-0.5 inline-flex items-center gap-1">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#7d4308]" />
                          {meta.reminderCount > 0 ? (
                            <span className="h-1.5 w-1.5 rounded-full bg-[#1f6b4f]" />
                          ) : null}
                        </span>
                      ) : null}
                    </span>
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <MiniCalendar month={nextMini} tint="bg-[#f7efe2]/97" />
    </section>
  );
};
