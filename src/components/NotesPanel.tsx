"use client";
import { AnimatePresence, motion } from "framer-motion";
import type { Note, Theme } from "@/lib/types";
import type { DateRange } from "@/lib/types";
import { clampRange, rangeKey } from "@/lib/dateUtils";

interface Props {
  activeTab: "month" | "range";
  setActiveTab: (t: "month" | "range") => void;
  noteInput: string;
  setNoteInput: (v: string) => void;
  notes: Note[];
  range: DateRange;
  theme: Theme;
  onSave: () => void;
  onDelete: (id: string) => void;
}

export default function NotesPanel({
  activeTab, setActiveTab, noteInput, setNoteInput,
  notes, range, theme, onSave, onDelete,
}: Props) {
  const hasRange = !!(range.start && range.end);
  const placeholder =
    activeTab === "range" && !hasRange
      ? "Select a date range first…"
      : "Jot down your notes here…";

  return (
    <div className="flex flex-col gap-3 h-full font-body">
      <p className="text-[11px] font-medium tracking-wider text-gray-400 uppercase">Notes</p>

      {/* Tabs */}
      <div className="flex gap-2">
        {(["month", "range"] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className="text-[11px] px-3 py-1 rounded-full border transition-all duration-150 font-body capitalize"
            style={
              activeTab === tab
                ? { background: theme.accent, color: "#fff", borderColor: theme.accent }
                : { background: "transparent", color: "#888", borderColor: "#d0d0d0" }
            }
          >
            {tab === "month" ? "Month" : "Selected Range"}
          </button>
        ))}
      </div>

      {/* Input */}
      <textarea
        value={noteInput}
        onChange={(e) => setNoteInput(e.target.value)}
        placeholder={placeholder}
        disabled={activeTab === "range" && !hasRange}
        rows={4}
        onKeyDown={(e) => {
          if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) onSave();
        }}
        className="w-full border rounded-xl px-3 py-2.5 text-[13px] resize-none transition-colors duration-150 leading-relaxed disabled:opacity-40"
        style={{
          borderColor: "#e0e0e0",
          outline: "none",
          fontFamily: "var(--font-body, 'DM Sans', sans-serif)",
        }}
        onFocus={(e) => { e.target.style.borderColor = theme.accent; }}
        onBlur={(e) => { e.target.style.borderColor = "#e0e0e0"; }}
      />
      <p className="text-[10px] text-gray-400 -mt-1">⌘↩ to save quickly</p>

      {(() => {
        const isDisabled = !noteInput.trim() || (activeTab === "range" && !hasRange);
        return (
          <button
            type="button"
            onClick={onSave}
            disabled={isDisabled}
            className="w-full py-2 rounded-xl text-[13px] font-medium transition-all duration-200 active:scale-[0.98] cursor-pointer disabled:cursor-not-allowed"
            style={{
              background: isDisabled ? "#e0e0e0" : theme.accentDark,
              color: isDisabled ? "#a0a0a0" : "#ffffff",
            }}
            onMouseEnter={(e) => {
              if (!isDisabled) (e.target as HTMLElement).style.background = theme.accent;
            }}
            onMouseLeave={(e) => {
              if (!isDisabled) (e.target as HTMLElement).style.background = theme.accentDark;
            }}
          >
            Save note
          </button>
        );
      })()}

      {/* Notes list */}
      <div className="flex-1 overflow-y-auto flex flex-col gap-2 min-h-0">
        <AnimatePresence initial={false}>
          {notes.length === 0 && (
            <p className="text-[12px] text-gray-400 text-center py-4">No notes yet</p>
          )}
          {notes.map((note) => (
            <motion.div
              key={note.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.18 }}
              className="flex items-start gap-2 rounded-xl p-3 border"
              style={{ background: "#fafaf9", borderColor: "#ebebeb" }}
            >
              <p className="flex-1 text-[12.5px] leading-relaxed text-gray-700">{note.text}</p>
              <div className="flex flex-col items-end gap-1 flex-shrink-0">
                <span className="text-[10px] text-gray-400">{note.createdAt}</span>
                <button
                  type="button"
                  onClick={() => onDelete(note.id)}
                  className="text-[14px] text-gray-300 hover:text-red-400 transition-colors leading-none"
                >
                  ×
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
