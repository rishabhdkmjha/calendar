"use client";
import { memo } from "react";
import { motion } from "framer-motion";
import clsx from "clsx";
import type { Theme } from "@/lib/types";

interface Props {
  day: number | null;
  isCurrentMonth: boolean;
  isToday: boolean;
  isSat: boolean;
  isSun: boolean;
  isRangeStart: boolean;
  isRangeEnd: boolean;
  isInRange: boolean;
  hasNote: boolean;
  holiday: string | null;
  theme: Theme;
  onClick: () => void;
}

const DayCell = memo(function DayCell({
  day, isCurrentMonth, isToday, isSat, isSun,
  isRangeStart, isRangeEnd, isInRange,
  hasNote, holiday, theme, onClick,
}: Props) {
  if (day === null) return <div className="day-empty" />;

  const isSelected = isRangeStart || isRangeEnd;
  const inactive = !isCurrentMonth;

  return (
    <motion.button
      type="button"
      onClick={inactive ? undefined : onClick}
      whileHover={isCurrentMonth ? { scale: 1.08 } : {}}
      whileTap={isCurrentMonth ? { scale: 0.93 } : {}}
      title={holiday ?? undefined}
      className={clsx(
        "day-cell relative flex items-center justify-center text-[13px] rounded-[6px] select-none transition-colors duration-100 min-h-[30px] font-body",
        inactive && "opacity-30 cursor-default pointer-events-none",
        isCurrentMonth && !isSelected && !isInRange && "cursor-pointer",
        isSat && isCurrentMonth && !isSelected && "text-[var(--accent)]",
        isSun && isCurrentMonth && !isSelected && "text-[#e24b4a]",
        isRangeStart && !isRangeEnd && "rounded-r-none",
        isRangeEnd && !isRangeStart && "rounded-l-none",
        isInRange && "rounded-none",
        holiday && isCurrentMonth && !isSelected && "italic",
      )}
      style={{
        background: isSelected
          ? theme.accent
          : isInRange
          ? theme.accentLight
          : undefined,
        color: isSelected ? "#fff" : undefined,
      }}
    >
      {day}
      {isToday && !isSelected && (
        <span
          className="absolute bottom-[3px] left-1/2 -translate-x-1/2 w-[4px] h-[4px] rounded-full"
          style={{ background: theme.accent }}
        />
      )}
      {hasNote && !isSelected && (
        <span
          className="absolute top-[3px] right-[3px] w-[5px] h-[5px] rounded-full opacity-70"
          style={{ background: theme.accent }}
        />
      )}
      {holiday && isCurrentMonth && !isSelected && (
        <span
          className="absolute bottom-[3px] left-1/2 -translate-x-1/2 w-[3px] h-[3px] rounded-full opacity-50"
          style={{ background: isSun ? "#e24b4a" : theme.accent }}
        />
      )}
    </motion.button>
  );
});

export default DayCell;
