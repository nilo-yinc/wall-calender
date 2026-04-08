"use client";

import { useEffect, useState } from "react";

import { CalendarGrid } from "@/features/calendar/components/CalendarGrid";
import { CalendarHeader } from "@/features/calendar/components/CalendarHeader";
import { PlannerPanel } from "@/features/calendar/components/PlannerPanel";
import { RangeNotepad } from "@/features/calendar/components/RangeNotepad";
import { useCalendarWorkspace } from "@/features/calendar/hooks/useCalendarWorkspace";

export const CalendarCard = () => {
  const {
    currentMonthLabel,
    visibleMonth,
    monthKey,
    weeks,
    prevMini,
    nextMini,
    rangeLabel,
    rangeKey,
    hasSelection,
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
    getDefaultItemDraft,
  } = useCalendarWorkspace();
  const [isPlannerOpen, setIsPlannerOpen] = useState(false);

  useEffect(() => {
    if (!isPlannerOpen) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsPlannerOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isPlannerOpen]);

  const handleSelectDate = (date: Date) => {
    selectDate(date);
    setIsPlannerOpen(true);
  };

  return (
    <div className="relative w-[min(96vw,760px)] lg:w-[720px]">
      <article className="relative rounded-[1.9rem] border border-[#bda582] bg-[linear-gradient(180deg,#f7efe2_0%,#f1e6d3_100%)] shadow-[0_56px_120px_rgba(20,14,9,0.3),0_14px_30px_rgba(20,14,9,0.2),inset_0_0_0_1px_rgba(255,255,255,0.65)]">
        <div className="pointer-events-none absolute inset-3 rounded-[1.5rem] border border-[#e4d4ba] bg-[linear-gradient(180deg,rgba(255,255,255,0.34)_0%,rgba(255,248,238,0.18)_42%,rgba(224,204,171,0.2)_100%)]" />
        <div className="pointer-events-none absolute inset-0 rounded-[1.9rem] bg-[radial-gradient(circle_at_22%_6%,rgba(255,249,239,0.5)_0%,rgba(255,249,239,0)_34%),radial-gradient(circle_at_80%_80%,rgba(186,152,104,0.16)_0%,rgba(186,152,104,0)_38%)]" />

        <CalendarHeader
          monthLabel={currentMonthLabel}
          visibleMonth={visibleMonth}
          monthItemsCount={monthItemsCount}
          onPrevMonth={goToPreviousMonth}
          onNextMonth={goToNextMonth}
        />

        <div key={monthKey} className="relative">
          <CalendarGrid
            weeks={weeks}
            prevMini={prevMini}
            nextMini={nextMini}
            onSelectDate={handleSelectDate}
            isInRange={isInRange}
            isRangeStart={isRangeStart}
            isRangeEnd={isRangeEnd}
            getDayMeta={getDayMeta}
          />
        </div>

        <div className="grid gap-3 px-4 pb-5 sm:px-5 sm:pb-6">
          <RangeNotepad rangeKey={rangeKey} rangeLabel={rangeLabel} />

          <section className="grid gap-3 sm:grid-cols-[1.2fr_0.8fr]">
            <article className="rounded-2xl border border-[#c5ab80] bg-[#fbf5ea]/98 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="font-[family-name:var(--font-cinzel)] text-base tracking-[0.12em] text-[#3e2811] uppercase">
                    Planner Drawer
                  </h3>
                  <p className="mt-1 text-sm leading-5 text-[#4b3720]">
                    Click any date to open the planner popup.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsPlannerOpen(true)}
                  disabled={!hasSelection}
                  className="rounded-xl border border-[#835b28] bg-[linear-gradient(135deg,#8a6330_0%,#b88d50_100%)] px-3.5 py-2 text-xs font-semibold tracking-[0.1em] text-[#fffaf2] uppercase disabled:cursor-not-allowed disabled:border-[#a88756] disabled:bg-[#dcc39c] disabled:text-[#4f3518]"
                >
                  Open Planner
                </button>
              </div>
            </article>

            <article className="rounded-2xl border border-[#c5ab80] bg-[#fbf5ea]/98 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]">
              <h3 className="font-[family-name:var(--font-cinzel)] text-base tracking-[0.12em] text-[#3e2811] uppercase">
                Quick View
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#3f2f1b]">
                {selectedItems.length
                  ? `${selectedItems.length} saved item${selectedItems.length > 1 ? "s" : ""} for the active selection.`
                  : "No items saved for the active selection yet."}
              </p>
              <p className="mt-1 text-sm leading-6 text-[#4e3920]">
                {upcomingReminders.length
                  ? `${upcomingReminders.length} upcoming reminder${upcomingReminders.length > 1 ? "s" : ""} in the next month.`
                  : "No reminders scheduled in the next month."}
              </p>
            </article>
          </section>
        </div>
      </article>

      {isPlannerOpen ? (
        <PlannerPanel
          key={rangeLabel}
          rangeLabel={rangeLabel}
          selectedItems={selectedItems}
          upcomingReminders={upcomingReminders}
          getDefaultDraft={getDefaultItemDraft}
          onClose={() => setIsPlannerOpen(false)}
          onSaveItem={createOrUpdateItem}
          onDeleteItem={deleteItem}
        />
      ) : null}
    </div>
  );
};
