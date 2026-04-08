"use client";
import { useState, useCallback, useEffect } from "react";
import { Note, DateRange } from "@/lib/types";
import { THEMES } from "@/lib/constants";
import { clampRange, monthKey, rangeKey } from "@/lib/dateUtils";

const STORAGE_KEY = "wall-calendar-notes";
const THEME_KEY = "wall-calendar-theme";

function loadNotes(): Record<string, Note[]> {
  if (typeof window === "undefined") return {};
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"); }
  catch { return {}; }
}

function persistNotes(db: Record<string, Note[]>) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

export function useCalendar() {
  const today = new Date();
  const [curYear, setCurYear]         = useState(today.getFullYear());
  const [curMonth, setCurMonth]       = useState(today.getMonth());
  const [range, setRange]             = useState<DateRange>({ start: null, end: null });
  const [notesDB, setNotesDB]         = useState<Record<string, Note[]>>({});
  const [themeIdx, setThemeIdx]       = useState(0);
  const [showHolidays, setShowHolidays] = useState(true);
  const [activeNoteTab, setActiveNoteTab] = useState<"month" | "range">("month");
  const [noteInput, setNoteInput]     = useState("");
  const [hydrated, setHydrated]       = useState(false);

  useEffect(() => {
    setNotesDB(loadNotes());
    const saved = localStorage.getItem(THEME_KEY);
    if (saved) {
      const idx = THEMES.findIndex((t) => t.id === saved);
      if (idx >= 0) setThemeIdx(idx);
    }
    setHydrated(true);
  }, []);

  const theme = THEMES[themeIdx];

  const goPrev = useCallback(() => {
    setCurMonth((m) => { if (m === 0) { setCurYear((y) => y - 1); return 11; } return m - 1; });
  }, []);

  const goNext = useCallback(() => {
    setCurMonth((m) => { if (m === 11) { setCurYear((y) => y + 1); return 0; } return m + 1; });
  }, []);

  const jumpToMonth = useCallback((year: number, month: number) => {
    setCurYear(year);
    setCurMonth(month);
  }, []);

  const handleDayClick = useCallback((date: Date) => {
    setRange((prev) => {
      if (!prev.start || (prev.start && prev.end)) return { start: date, end: null };
      if (date.toDateString() === prev.start.toDateString()) return { start: null, end: null };
      return { start: prev.start, end: date };
    });
  }, []);

  const getNoteKey = useCallback(() => {
    if (activeNoteTab === "month") return `month_${monthKey(curYear, curMonth)}`;
    if (activeNoteTab === "range" && range.start && range.end) {
      const { start, end } = clampRange(range.start, range.end);
      return rangeKey(start!, end!);
    }
    return `month_${monthKey(curYear, curMonth)}`;
  }, [activeNoteTab, curYear, curMonth, range]);

  const currentNotes = notesDB[getNoteKey()] ?? [];

  const saveNote = useCallback(() => {
    const text = noteInput.trim();
    if (!text) return;
    const key = getNoteKey();
    const note: Note = {
      id: `${Date.now()}-${Math.random()}`,
      text,
      createdAt: new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short" }),
      key,
    };
    setNotesDB((prev) => {
      const next = { ...prev, [key]: [...(prev[key] ?? []), note] };
      persistNotes(next);
      return next;
    });
    setNoteInput("");
  }, [noteInput, getNoteKey]);

  const deleteNote = useCallback((noteId: string) => {
    const key = getNoteKey();
    setNotesDB((prev) => {
      const next = { ...prev, [key]: (prev[key] ?? []).filter((n) => n.id !== noteId) };
      persistNotes(next);
      return next;
    });
  }, [getNoteKey]);

  const changeTheme = useCallback((idx: number) => {
    setThemeIdx(idx);
    localStorage.setItem(THEME_KEY, THEMES[idx].id);
  }, []);

  // Days with notes in current month
  const daysWithNotes = new Set<number>();
  Object.entries(notesDB).forEach(([key, notes]) => {
    if (!notes.length) return;
    const match = key.match(/^(\d{4})-(\d+)-(\d+)$/);
    if (match) {
      const [, y, m, d] = match.map(Number);
      if (y === curYear && m - 1 === curMonth) daysWithNotes.add(d);
    }
  });

  return {
    curYear, curMonth, range, theme, themeIdx,
    showHolidays, setShowHolidays,
    activeNoteTab, setActiveNoteTab,
    noteInput, setNoteInput,
    currentNotes, daysWithNotes,
    notesDB,
    hydrated,
    goPrev, goNext, jumpToMonth, handleDayClick,
    saveNote, deleteNote, changeTheme,
    getNoteKey,
  };
}
