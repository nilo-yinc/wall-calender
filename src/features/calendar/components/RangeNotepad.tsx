import { useEffect, useState } from "react";

import {
  getRangeNote,
  removeRangeNote,
  saveRangeNote,
} from "@/features/calendar/services/storage";

export interface RangeNotepadProps {
  readonly rangeKey: string | null;
  readonly rangeLabel: string;
}

export const RangeNotepad = ({ rangeKey, rangeLabel }: Readonly<RangeNotepadProps>) => {
  const [value, setValue] = useState("");

  useEffect(() => {
    setValue(getRangeNote(rangeKey));
  }, [rangeKey]);

  useEffect(() => {
    if (!rangeKey) {
      return;
    }

    if (!value.trim()) {
      removeRangeNote(rangeKey);
      return;
    }

    saveRangeNote(rangeKey, value);
  }, [rangeKey, value]);

  return (
    <section className="rounded-2xl border border-[#c9b08a] bg-[#faf2e4]/96 p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.88)]">
      <header className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-[family-name:var(--font-cinzel)] text-sm tracking-[0.16em] text-[#4f3418] uppercase">
          Range Notes
        </h3>
        <span className="text-xs text-[#5d4930]">{rangeLabel}</span>
      </header>

      <div className="rounded-xl border border-[#cdb48d] bg-[repeating-linear-gradient(to_bottom,#fffdf8_0,#fffdf8_28px,#e3d2b3_29px)] px-3 py-2 shadow-[inset_0_2px_7px_rgba(0,0,0,0.05)]">
        <textarea
          value={value}
          onChange={(event) => setValue(event.target.value)}
          disabled={!rangeKey}
          placeholder="Select a full date range to save notes for that period."
          className="h-16 w-full resize-none bg-transparent text-sm leading-[29px] text-[#352718] outline-none placeholder:text-[#89765b] disabled:cursor-not-allowed disabled:opacity-60 sm:h-20"
        />
      </div>
    </section>
  );
};
