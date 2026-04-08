"use client";
import { THEMES } from "@/lib/constants";
import type { Theme } from "@/lib/types";

interface Props {
  themeIdx: number;
  showHolidays: boolean;
  onThemeChange: (i: number) => void;
  onToggleHolidays: () => void;
}

export default function ThemeBar({ themeIdx, showHolidays, onThemeChange, onToggleHolidays }: Props) {
  return (
    <div
      className="flex items-center gap-2 px-6 py-2.5 border-t font-body"
      style={{ borderColor: "#ebebeb", background: "#fafaf9" }}
    >
      <span className="text-[11px] text-gray-400 mr-1">Theme</span>
      {THEMES.map((t, i) => (
        <button
          key={t.id}
          type="button"
          title={t.label}
          onClick={() => onThemeChange(i)}
          className="w-[18px] h-[18px] rounded-full border-2 transition-transform duration-150 hover:scale-110"
          style={{
            background: t.accent,
            borderColor: themeIdx === i ? "#333" : "transparent",
          }}
        />
      ))}
      <div className="ml-auto flex items-center gap-2 cursor-pointer" onClick={onToggleHolidays}>
        <span className="text-[11px] text-gray-400">Holidays</span>
        <div
          className="relative w-[30px] h-[16px] rounded-full transition-colors duration-200"
          style={{ background: showHolidays ? THEMES[themeIdx].accent : "#d0d0d0" }}
        >
          <div
            className="absolute top-[2px] w-[12px] h-[12px] rounded-full bg-white transition-all duration-200"
            style={{ left: showHolidays ? "16px" : "2px" }}
          />
        </div>
      </div>
    </div>
  );
}
