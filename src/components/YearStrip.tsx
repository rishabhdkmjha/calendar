"use client";
import { motion } from "framer-motion";
import { MONTHS } from "@/lib/constants";
import type { Theme } from "@/lib/types";
import type { Note } from "@/lib/types";

interface Props {
  year: number;
  currentMonth: number;
  theme: Theme;
  notesDB: Record<string, Note[]>;
  onMonthClick: (month: number) => void;
}

export default function YearStrip({ year, currentMonth, theme, notesDB, onMonthClick }: Props) {
  const today = new Date();

  function hasNotesForMonth(m: number) {
    const key = `month_${year}-${m}`;
    return (notesDB[key]?.length ?? 0) > 0;
  }

  return (
    <div className="border-t border-gray-100 px-4 py-3" style={{ background: "#fafaf8" }}>
      <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-2 font-medium">{year}</p>
      <div className="grid grid-cols-12 gap-1">
        {MONTHS.map((name, m) => {
          const isCurrent = m === currentMonth;
          const isToday = today.getFullYear() === year && today.getMonth() === m;
          const hasNotes = hasNotesForMonth(m);

          return (
            <motion.button
              key={m}
              type="button"
              onClick={() => onMonthClick(m)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.93 }}
              className="relative flex flex-col items-center py-1 px-0.5 rounded-md transition-colors text-center"
              style={{
                background: isCurrent ? theme.accent : "transparent",
                minWidth: 0,
              }}
              title={name}
            >
              <span
                className="text-[9px] font-medium leading-none"
                style={{ color: isCurrent ? "#fff" : isToday ? theme.accent : "#888" }}
              >
                {name.slice(0, 3).toUpperCase()}
              </span>
              {hasNotes && (
                <span
                  className="mt-0.5 w-[4px] h-[4px] rounded-full"
                  style={{ background: isCurrent ? "rgba(255,255,255,0.75)" : theme.accent }}
                />
              )}
              {!hasNotes && <span className="mt-0.5 w-[4px] h-[4px]" />}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
