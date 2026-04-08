"use client";

import { MonthlyHero } from "@/features/calendar/components/MonthlyHero";

export interface CalendarHeaderProps {
  readonly monthLabel: string;
  readonly visibleMonth: Date;
  readonly monthItemsCount: number;
  readonly onPrevMonth: () => void;
  readonly onNextMonth: () => void;
}

export const CalendarHeader = ({
  monthLabel,
  visibleMonth,
  monthItemsCount,
  onPrevMonth,
  onNextMonth,
}: Readonly<CalendarHeaderProps>) => {
  const monthIndex = visibleMonth.getMonth();

  return (
    <header className="relative rounded-t-[1.9rem] bg-[linear-gradient(180deg,#f7efe2_0%,#efdfc8_100%)] px-6 pt-15 pb-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.88),inset_0_-2px_8px_rgba(81,58,25,0.1)] sm:px-8">
      <div className="absolute left-1/2 top-0 h-14 w-[3px] -translate-x-1/2 -translate-y-full bg-gradient-to-b from-[#6f4731] to-[#3e2415]" />
      <div className="absolute left-1/2 top-0 h-8 w-8 -translate-x-1/2 -translate-y-[155%] rounded-full border border-[#3f2f23]/70 bg-[#5f3f2f] shadow-[inset_0_1px_1px_rgba(255,255,255,0.32),0_6px_18px_rgba(0,0,0,0.25)]" />
      <div className="absolute inset-x-6 top-6 h-7 rounded-[2px] bg-gradient-to-r from-[#7f6036] via-[#c5a06a] to-[#7f6036] shadow-[inset_0_1px_1px_rgba(255,255,255,0.42),inset_0_-2px_3px_rgba(73,42,9,0.42),0_7px_16px_rgba(0,0,0,0.25)] sm:inset-x-8" />

      <div className="absolute inset-x-8 top-[28px] flex justify-between px-2 sm:inset-x-12">
        {Array.from({ length: 12 }).map((_, index) => (
          <span
            key={index}
            className="h-6 w-3.5 rounded-b-full border border-[#8d8680] bg-gradient-to-b from-[#f0ede5] via-[#c6b7a0] to-[#8b7862] shadow-[0_5px_12px_rgba(0,0,0,0.24)]"
          />
        ))}
      </div>

      <div className="absolute left-1/2 top-14 h-6 w-14 -translate-x-1/2 rounded-b-full border border-[#c7bca8] bg-[#e2d5c1] shadow-[inset_0_-2px_4px_rgba(88,71,43,0.22)]" />

      <MonthlyHero monthIndex={monthIndex} />

      <div className="relative mt-4 overflow-hidden rounded-full border border-[#9f7941]/55 bg-[linear-gradient(90deg,#dfc08d_0%,#f0dbb3_50%,#dfc08d_100%)] px-2 py-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_7px_16px_rgba(0,0,0,0.14)]">
        <div className="relative flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onPrevMonth}
            className="rounded-full border border-[#8e6730]/60 bg-[#fff8ea] px-2.5 py-1.5 text-[#4c3216] shadow-[inset_0_1px_0_rgba(255,255,255,0.88)] transition hover:bg-white"
            aria-label="Go to previous month"
          >
            <span className="block text-sm leading-none">&#x2039;</span>
          </button>

          <div className="space-y-0.5 text-center">
            <p className="font-[family-name:var(--font-cinzel)] text-sm tracking-[0.28em] text-[#4a2f12] sm:text-base">
              {monthLabel}
            </p>
            <p className="text-[10px] tracking-[0.16em] text-[#593f21] uppercase">
              {monthItemsCount} plans this month
            </p>
          </div>

          <button
            type="button"
            onClick={onNextMonth}
            className="rounded-full border border-[#8e6730]/60 bg-[#fff8ea] px-2.5 py-1.5 text-[#4c3216] shadow-[inset_0_1px_0_rgba(255,255,255,0.88)] transition hover:bg-white"
            aria-label="Go to next month"
          >
            <span className="block text-sm leading-none">&#x203A;</span>
          </button>
        </div>
      </div>
    </header>
  );
};
