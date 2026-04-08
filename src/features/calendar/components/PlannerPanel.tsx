"use client";

import { format } from "date-fns";
import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";

import { reminderOptions } from "@/features/calendar/constants";
import type { CalendarItemInput } from "@/features/calendar/hooks/useCalendarWorkspace";
import type { CalendarItem } from "@/features/calendar/types";

export interface PlannerPanelProps {
  rangeLabel: string;
  selectedItems: CalendarItem[];
  upcomingReminders: CalendarItem[];
  getDefaultDraft: () => CalendarItemInput;
  onClose: () => void;
  onSaveItem: (input: CalendarItemInput) => void;
  onDeleteItem: (id: string) => void;
}

const toDraft = (item: CalendarItem): CalendarItemInput => ({
  id: item.id,
  title: item.title,
  kind: item.kind,
  description: item.description,
  assignee: item.assignee,
  location: item.location,
  startDate: item.startDate,
  endDate: item.endDate,
  startTime: item.startTime,
  endTime: item.endTime,
  allDay: item.allDay,
  reminderMinutes: item.reminderMinutes,
  repeat: item.repeat,
  status: item.status,
  priority: item.priority,
});

const emptyTitleWarning = "Please add a title before saving.";

export const PlannerPanel = ({
  rangeLabel,
  selectedItems,
  upcomingReminders,
  getDefaultDraft,
  onClose,
  onSaveItem,
  onDeleteItem,
}: Readonly<PlannerPanelProps>) => {
  const [draft, setDraft] = useState<CalendarItemInput>(getDefaultDraft());
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState("");

  const selectedSummary = useMemo(() => {
    if (!selectedItems.length) {
      return "No tasks or events saved yet.";
    }

    return `${selectedItems.length} item${selectedItems.length > 1 ? "s" : ""} for this selection`;
  }, [selectedItems]);

  const resetForm = () => {
    setDraft(getDefaultDraft());
    setEditingId(null);
    setError("");
  };

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!draft.title.trim()) {
      setError(emptyTitleWarning);
      return;
    }

    onSaveItem({
      ...draft,
      title: draft.title.trim(),
    });
    resetForm();
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 z-40 flex items-center justify-center rounded-[1.9rem] bg-[#1e1710]/38 p-3 backdrop-blur-[2px] sm:p-4"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.98, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.98, y: 12 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          onClick={(event) => event.stopPropagation()}
          className="relative max-h-[calc(100%-1rem)] w-[min(94%,700px)] overflow-hidden rounded-[2rem] border border-[#c7b79d] bg-[linear-gradient(180deg,#f6efe0_0%,#efe4d1_100%)] shadow-[0_34px_80px_rgba(19,13,8,0.32)]"
        >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.45),transparent_40%)]" />
            <div className="relative flex items-center justify-between border-b border-[#d7c8ae] px-5 py-4 sm:px-6">
              <div>
                <h3 className="font-[family-name:var(--font-cinzel)] text-lg tracking-[0.18em] text-[#51391d] uppercase">
                  Planner
                </h3>
                <p className="mt-1 text-sm text-[#75624b]">{rangeLabel}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-[#c8b391] bg-white/60 px-3 py-1 text-xs tracking-[0.12em] text-[#674c2a] uppercase"
              >
                Close
              </button>
            </div>

            <div className="relative grid max-h-[calc(100%-76px)] gap-4 overflow-y-auto p-5 sm:grid-cols-[1.15fr_0.85fr] sm:p-6">
              <section className="grid gap-3">
                <div className="rounded-2xl border border-[#d7caaf] bg-[#fffaf1]/82 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h4 className="text-xs tracking-[0.14em] text-[#6a583e] uppercase">
                        Create or Update
                      </h4>
                      <p className="text-xs text-[#84735b]">{selectedSummary}</p>
                    </div>
                    {editingId ? (
                      <span className="rounded-full bg-[#e8dbc5] px-2.5 py-1 text-[10px] tracking-[0.12em] text-[#6f5632] uppercase">
                        Editing item
                      </span>
                    ) : null}
                  </div>

                  <form onSubmit={onSubmit} className="grid gap-2.5">
                    <div className="grid gap-2 sm:grid-cols-2">
                      <input
                        value={draft.title}
                        onChange={(event) =>
                          setDraft((prev) => ({ ...prev, title: event.target.value }))
                        }
                        placeholder="Title"
                        className="rounded-xl border border-[#d5c6aa] bg-[#fffdf8] px-3 py-2.5 text-sm text-[#3f3426] outline-none focus:border-[#9c7b3f]"
                      />
                      <input
                        value={draft.assignee}
                        onChange={(event) =>
                          setDraft((prev) => ({ ...prev, assignee: event.target.value }))
                        }
                        placeholder="Assignee"
                        className="rounded-xl border border-[#d5c6aa] bg-[#fffdf8] px-3 py-2.5 text-sm text-[#3f3426] outline-none focus:border-[#9c7b3f]"
                      />
                    </div>

                    <div className="grid gap-2 sm:grid-cols-3">
                      <select
                        value={draft.kind}
                        onChange={(event) =>
                          setDraft((prev) => ({
                            ...prev,
                            kind: event.target.value as CalendarItem["kind"],
                          }))
                        }
                        className="rounded-xl border border-[#d5c6aa] bg-[#fffdf8] px-3 py-2.5 text-sm text-[#3f3426] outline-none focus:border-[#9c7b3f]"
                      >
                        <option value="event">Event</option>
                        <option value="task">Task</option>
                      </select>
                      <select
                        value={draft.status}
                        onChange={(event) =>
                          setDraft((prev) => ({
                            ...prev,
                            status: event.target.value as CalendarItem["status"],
                          }))
                        }
                        className="rounded-xl border border-[#d5c6aa] bg-[#fffdf8] px-3 py-2.5 text-sm text-[#3f3426] outline-none focus:border-[#9c7b3f]"
                      >
                        <option value="todo">To do</option>
                        <option value="in_progress">In progress</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                      <select
                        value={draft.priority}
                        onChange={(event) =>
                          setDraft((prev) => ({
                            ...prev,
                            priority: event.target.value as CalendarItem["priority"],
                          }))
                        }
                        className="rounded-xl border border-[#d5c6aa] bg-[#fffdf8] px-3 py-2.5 text-sm text-[#3f3426] outline-none focus:border-[#9c7b3f]"
                      >
                        <option value="low">Low priority</option>
                        <option value="medium">Medium priority</option>
                        <option value="high">High priority</option>
                      </select>
                    </div>

                    <div className="grid gap-2 sm:grid-cols-2">
                      <label className="grid gap-1 text-xs text-[#6e5d47]">
                        Start date
                        <input
                          type="date"
                          value={draft.startDate}
                          onChange={(event) =>
                            setDraft((prev) => ({ ...prev, startDate: event.target.value }))
                          }
                          className="rounded-xl border border-[#d5c6aa] bg-[#fffdf8] px-3 py-2.5 text-sm text-[#3f3426] outline-none focus:border-[#9c7b3f]"
                        />
                      </label>
                      <label className="grid gap-1 text-xs text-[#6e5d47]">
                        End date
                        <input
                          type="date"
                          value={draft.endDate}
                          onChange={(event) =>
                            setDraft((prev) => ({ ...prev, endDate: event.target.value }))
                          }
                          className="rounded-xl border border-[#d5c6aa] bg-[#fffdf8] px-3 py-2.5 text-sm text-[#3f3426] outline-none focus:border-[#9c7b3f]"
                        />
                      </label>
                    </div>

                    <label className="inline-flex items-center gap-2 text-xs text-[#6e5d47]">
                      <input
                        type="checkbox"
                        checked={draft.allDay}
                        onChange={(event) =>
                          setDraft((prev) => ({ ...prev, allDay: event.target.checked }))
                        }
                      />
                      All day
                    </label>

                    {!draft.allDay ? (
                      <div className="grid gap-2 sm:grid-cols-2">
                        <label className="grid gap-1 text-xs text-[#6e5d47]">
                          Start time
                          <input
                            type="time"
                            value={draft.startTime}
                            onChange={(event) =>
                              setDraft((prev) => ({ ...prev, startTime: event.target.value }))
                            }
                            className="rounded-xl border border-[#d5c6aa] bg-[#fffdf8] px-3 py-2.5 text-sm text-[#3f3426] outline-none focus:border-[#9c7b3f]"
                          />
                        </label>
                        <label className="grid gap-1 text-xs text-[#6e5d47]">
                          End time
                          <input
                            type="time"
                            value={draft.endTime}
                            onChange={(event) =>
                              setDraft((prev) => ({ ...prev, endTime: event.target.value }))
                            }
                            className="rounded-xl border border-[#d5c6aa] bg-[#fffdf8] px-3 py-2.5 text-sm text-[#3f3426] outline-none focus:border-[#9c7b3f]"
                          />
                        </label>
                      </div>
                    ) : null}

                    <div className="grid gap-2 sm:grid-cols-2">
                      <select
                        value={draft.repeat}
                        onChange={(event) =>
                          setDraft((prev) => ({
                            ...prev,
                            repeat: event.target.value as CalendarItem["repeat"],
                          }))
                        }
                        className="rounded-xl border border-[#d5c6aa] bg-[#fffdf8] px-3 py-2.5 text-sm text-[#3f3426] outline-none focus:border-[#9c7b3f]"
                      >
                        <option value="none">No repeat</option>
                        <option value="daily">Repeat daily</option>
                        <option value="weekly">Repeat weekly</option>
                        <option value="monthly">Repeat monthly</option>
                        <option value="yearly">Repeat yearly</option>
                      </select>
                      <select
                        value={draft.reminderMinutes === null ? "" : `${draft.reminderMinutes}`}
                        onChange={(event) =>
                          setDraft((prev) => ({
                            ...prev,
                            reminderMinutes:
                              event.target.value === "" ? null : Number(event.target.value),
                          }))
                        }
                        className="rounded-xl border border-[#d5c6aa] bg-[#fffdf8] px-3 py-2.5 text-sm text-[#3f3426] outline-none focus:border-[#9c7b3f]"
                      >
                        {reminderOptions.map((option) => (
                          <option key={option.value || "none"} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <input
                      value={draft.location}
                      onChange={(event) =>
                        setDraft((prev) => ({ ...prev, location: event.target.value }))
                      }
                      placeholder="Location or meeting link"
                      className="rounded-xl border border-[#d5c6aa] bg-[#fffdf8] px-3 py-2.5 text-sm text-[#3f3426] outline-none focus:border-[#9c7b3f]"
                    />
                    <textarea
                      value={draft.description}
                      onChange={(event) =>
                        setDraft((prev) => ({ ...prev, description: event.target.value }))
                      }
                      placeholder="Description or notes"
                      className="h-24 rounded-xl border border-[#d5c6aa] bg-[#fffdf8] px-3 py-2.5 text-sm text-[#3f3426] outline-none focus:border-[#9c7b3f]"
                    />

                    {error ? <p className="text-xs text-[#9f412a]">{error}</p> : null}

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="submit"
                        className="rounded-xl border border-[#8e6930] bg-[linear-gradient(135deg,#8d6731_0%,#b18a4f_100%)] px-3.5 py-2 text-xs tracking-[0.1em] text-[#fffaf2] uppercase"
                      >
                        {editingId ? "Update item" : "Add item"}
                      </button>
                      <button
                        type="button"
                        onClick={resetForm}
                        className="rounded-xl border border-[#cfbf9f] bg-[#f5ecdc] px-3.5 py-2 text-xs tracking-[0.1em] text-[#6f5b40] uppercase"
                      >
                        Reset
                      </button>
                    </div>
                  </form>
                </div>
              </section>

              <section className="grid content-start gap-3">
                <article className="rounded-2xl border border-[#d7caaf] bg-[#fffaf1]/82 p-4">
                  <h4 className="mb-3 text-xs tracking-[0.14em] text-[#6a583e] uppercase">
                    Selection Agenda
                  </h4>
                  <div className="space-y-2">
                    {selectedItems.length ? (
                      selectedItems.map((item) => (
                        <div
                          key={item.id}
                          className="rounded-xl border border-[#e1d6c0] bg-[#fffdf8] px-3 py-2.5"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="text-sm font-medium text-[#433524]">
                                {item.title}
                              </p>
                              <p className="text-xs text-[#786650]">
                                {format(new Date(`${item.startDate}T00:00:00`), "MMM d")}
                                {" - "}
                                {format(new Date(`${item.endDate}T00:00:00`), "MMM d")}
                                {item.allDay ? " | All day" : ` | ${item.startTime}-${item.endTime}`}
                              </p>
                            </div>
                            <span className="rounded-full bg-[#efe3d0] px-2 py-0.5 text-[10px] tracking-[0.12em] text-[#6a5533] uppercase">
                              {item.kind}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-[#786650]">
                            {item.assignee ? `Assignee: ${item.assignee}` : "Unassigned"} |{" "}
                            {item.status.replaceAll("_", " ")} | {item.priority}
                          </p>
                          <div className="mt-2 flex gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                setEditingId(item.id);
                                setDraft(toDraft(item));
                                setError("");
                              }}
                              className="rounded border border-[#cfbf9f] px-2 py-1 text-[10px] tracking-[0.08em] text-[#67553b] uppercase"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                onDeleteItem(item.id);
                                if (editingId === item.id) {
                                  resetForm();
                                }
                              }}
                              className="rounded border border-[#dab8ac] px-2 py-1 text-[10px] tracking-[0.08em] text-[#94442e] uppercase"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-[#83725b]">
                        No items for the current date selection yet.
                      </p>
                    )}
                  </div>
                </article>

                <article className="rounded-2xl border border-[#d7caaf] bg-[#fffaf1]/82 p-4">
                  <h4 className="mb-3 text-xs tracking-[0.14em] text-[#6a583e] uppercase">
                    Upcoming Reminders
                  </h4>
                  <div className="space-y-2">
                    {upcomingReminders.length ? (
                      upcomingReminders.map((item) => (
                        <div
                          key={`reminder-${item.id}`}
                          className="rounded-xl border border-[#e1d6c0] bg-[#fffdf8] px-3 py-2.5"
                        >
                          <p className="text-sm font-medium text-[#433524]">{item.title}</p>
                          <p className="text-xs text-[#786650]">
                            {format(new Date(`${item.startDate}T00:00:00`), "EEE, MMM d")}
                            {item.allDay ? " | All day" : ` | ${item.startTime}`}
                          </p>
                          <p className="text-xs text-[#786650]">
                            Reminder {item.reminderMinutes} minutes before
                          </p>
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-[#83725b]">
                        No upcoming reminders in the next month.
                      </p>
                    )}
                  </div>
                </article>
              </section>
            </div>
          </motion.div>
        </motion.div>
    </AnimatePresence>
  );
};
