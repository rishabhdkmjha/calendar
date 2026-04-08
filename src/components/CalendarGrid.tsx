"use client";
import { useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import DayCell from "./DayCell";
import { WEEKDAYS, HOLIDAYS } from "@/lib/constants";
import { isSameDay, isToday as checkToday, clampRange, daysBetween, formatDate, formatShort } from "@/lib/dateUtils";
import type { Theme } from "@/lib/types";
import type { DateRange } from "@/lib/types";

interface Props {
  year: number;
  month: number;
  range: DateRange;
  daysWithNotes: Set<number>;
  showHolidays: boolean;
  theme: Theme;
  onDayClick: (d: Date) => void;
  directionKey: string;
}

export default function CalendarGrid({
  year, month, range, daysWithNotes, showHolidays, theme, onDayClick, directionKey,
}: Props) {
  const cells = useMemo(() => {
    const firstDow = new Date(year, month, 1).getDay(); // 0=Sun
    const offset = firstDow === 0 ? 6 : firstDow - 1; // Mon-based
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const prevDays = new Date(year, month, 0).getDate();
    const result: Array<{ day: number; isCurrentMonth: boolean; date: Date }> = [];
    for (let i = 0; i < offset; i++) {
      const d = prevDays - offset + 1 + i;
      result.push({ day: d, isCurrentMonth: false, date: new Date(year, month - 1, d) });
    }
    for (let d = 1; d <= daysInMonth; d++) {
      result.push({ day: d, isCurrentMonth: true, date: new Date(year, month, d) });
    }
    const rem = (7 - (result.length % 7)) % 7;
    for (let d = 1; d <= rem; d++) {
      result.push({ day: d, isCurrentMonth: false, date: new Date(year, month + 1, d) });
    }
    return result;
  }, [year, month]);

  const { start: rS, end: rE } = range.start && range.end
    ? clampRange(range.start, range.end)
    : { start: range.start, end: null };

  return (
    <div>
      <div className="grid grid-cols-7 gap-[2px] mb-1">
        {WEEKDAYS.map((w) => (
          <div
            key={w}
            className={`text-center text-[11px] font-medium py-1 font-body ${
              w === "SAT" ? "text-[var(--accent)]" : w === "SUN" ? "text-[#e24b4a]" : "text-gray-400"
            }`}
          >
            {w}
          </div>
        ))}
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={directionKey}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className="grid grid-cols-7 gap-[2px]"
        >
          {cells.map((cell, i) => {
            const dow = cell.date.getDay();
            const isRS = rS ? isSameDay(cell.date, rS) : false;
            const isRE = rE ? isSameDay(cell.date, rE) : false;
            const inRange = rS && rE ? cell.date > rS && cell.date < rE : false;
            const hk = `${cell.date.getMonth() + 1}-${cell.date.getDate()}`;
            const holiday = showHolidays && cell.isCurrentMonth ? (HOLIDAYS[hk] ?? null) : null;
            return (
              <DayCell
                key={`${cell.isCurrentMonth ? "c" : "o"}-${i}`}
                day={cell.day}
                isCurrentMonth={cell.isCurrentMonth}
                isToday={checkToday(cell.date)}
                isSat={dow === 6}
                isSun={dow === 0}
                isRangeStart={isRS}
                isRangeEnd={isRE}
                isInRange={inRange}
                hasNote={cell.isCurrentMonth && daysWithNotes.has(cell.day)}
                holiday={holiday}
                theme={theme}
                onClick={() => onDayClick(cell.date)}
              />
            );
          })}
        </motion.div>
      </AnimatePresence>

      {/* Range summary */}
      <AnimatePresence>
        {rS && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            className="mt-3 px-3 py-2 rounded-lg text-[12px] font-body"
            style={{ background: theme.accentLight, color: theme.accentDark, border: `0.5px solid ${theme.accentMid}40` }}
          >
            {rE ? (
              <>
                <span className="font-medium">{formatShort(rS)}</span>
                {" – "}
                <span className="font-medium">{formatDate(rE)}</span>
                {"  ·  "}
                <span>{daysBetween(rS, rE)} day{daysBetween(rS, rE) > 1 ? "s" : ""}</span>
              </>
            ) : (
              <>From <span className="font-medium">{formatDate(rS)}</span> — click an end date</>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
