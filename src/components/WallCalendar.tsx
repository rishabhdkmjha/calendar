"use client";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import dynamic from "next/dynamic";
import { useCalendar } from "@/hooks/useCalendar";
import CalendarGrid from "./CalendarGrid";
import NotesPanel from "./NotesPanel";
import ThemeBar from "./ThemeBar";
import YearStrip from "./YearStrip";
import { MONTHS } from "@/lib/constants";

const HeroCanvas = dynamic(() => import("./HeroCanvas"), { ssr: false });

const MONTH_MOODS: Record<number, { icon: string; label: string }> = {
  0:  { icon: "❄️", label: "Winter chill" },
  1:  { icon: "🌸", label: "Spring coming" },
  2:  { icon: "🌷", label: "Bloom season" },
  3:  { icon: "🌦️", label: "April showers" },
  4:  { icon: "☀️", label: "Warming up" },
  5:  { icon: "🌞", label: "Summer begins" },
  6:  { icon: "🏖️", label: "Peak summer" },
  7:  { icon: "🌻", label: "Late summer" },
  8:  { icon: "🍂", label: "Autumn leaves" },
  9:  { icon: "🎃", label: "Harvest time" },
  10: { icon: "🍁", label: "Deep autumn" },
  11: { icon: "🎄", label: "Festive season" },
};

export default function WallCalendar() {
  const cal = useCalendar();
  const [flipDir, setFlipDir] = useState<"next" | "prev">("next");
  const [pageKey, setPageKey] = useState("init");
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [showShortcuts, setShowShortcuts] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!cal.hydrated) return;
    setPageKey(`${cal.curYear}-${cal.curMonth}-${Date.now()}`);
  }, [cal.curYear, cal.curMonth, cal.hydrated]);

  // Keyboard shortcuts
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (["INPUT", "TEXTAREA"].includes((e.target as HTMLElement).tagName)) return;
      if (e.key === "ArrowLeft")  { setFlipDir("prev"); cal.goPrev(); }
      if (e.key === "ArrowRight") { setFlipDir("next"); cal.goNext(); }
      if (e.key === "?")          { setShowShortcuts((s) => !s); }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [cal]);

  function handlePrev() { setFlipDir("prev"); cal.goPrev(); }
  function handleNext() { setFlipDir("next"); cal.goNext(); }

  function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const dataUrl = ev.target?.result as string;
      setUploadedImage(dataUrl);
      autoThemeFromImage(dataUrl);
    };
    reader.readAsDataURL(file);
  }

  function autoThemeFromImage(dataUrl: string) {
    const img = new window.Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 40; canvas.height = 40;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.drawImage(img, 0, 0, 40, 40);
      const d = ctx.getImageData(0, 0, 40, 40).data;
      let r = 0, g = 0, b = 0, n = 0;
      for (let i = 0; i < d.length; i += 16) { r += d[i]; g += d[i+1]; b += d[i+2]; n++; }
      r = Math.round(r / n); g = Math.round(g / n); b = Math.round(b / n);
      const max = Math.max(r, g, b);
      if      (max === b && b > r + 20)  cal.changeTheme(0); // ocean
      else if (r > 100 && b > 100)       cal.changeTheme(1); // lavender
      else if (max === g && g > r + 20)  cal.changeTheme(2); // forest
      else if (max === r && r > b + 40)  cal.changeTheme(3); // sunset
      else                               cal.changeTheme(4); // slate
    };
    img.src = dataUrl;
  }

  const mood = MONTH_MOODS[cal.curMonth];

  // Days remaining in current month
  const daysRemaining = (() => {
    const today = new Date();
    const isCur = today.getFullYear() === cal.curYear && today.getMonth() === cal.curMonth;
    if (!isCur) return null;
    const last = new Date(cal.curYear, cal.curMonth + 1, 0).getDate();
    const rem = last - today.getDate();
    return rem > 0 ? `${rem} days remaining` : "Last day of the month";
  })();

  if (!cal.hydrated) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="w-8 h-8 rounded-full border-2 border-gray-200 border-t-gray-500 animate-spin" />
      </div>
    );
  }

  return (
    <div
      className="rounded-2xl overflow-hidden shadow-2xl border font-body w-full"
      style={{
        "--accent": cal.theme.accent,
        "--accent-dark": cal.theme.accentDark,
        "--accent-light": cal.theme.accentLight,
        borderColor: "#e0dcd6",
        maxWidth: 880,
        margin: "0 auto",
        perspective: "1400px",
      } as React.CSSProperties}
    >
      {/* ── Spiral binding ── */}
      <div
        className="flex justify-center gap-[17px] py-2.5 border-b"
        style={{ background: "#ece8e2", borderColor: "#ddd8d0" }}
      >
        {Array.from({ length: 11 }).map((_, i) => (
          <div key={i} className="relative w-[15px] h-[15px]">
            <div className="w-full h-full rounded-full border-[2px]" style={{ borderColor: "#a09890", background: "#c8c0b8" }} />
            <div className="absolute inset-[3.5px] rounded-full" style={{ background: "#908880" }} />
          </div>
        ))}
      </div>

      {/* ── Keyboard shortcut bar ── */}
      <div
        className="flex items-center justify-end gap-2 px-4 py-[5px] text-[10px] text-gray-400 cursor-pointer select-none border-b border-gray-100 hover:bg-gray-50 transition-colors"
        onClick={() => setShowShortcuts((s) => !s)}
      >
        <span>keyboard shortcuts</span>
        <kbd className="px-1.5 py-0.5 rounded border text-[10px] font-mono" style={{ borderColor: "#ddd", background: "#f5f5f5", color: cal.theme.accent }}>?</kbd>
      </div>

      <AnimatePresence>
        {showShortcuts && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="overflow-hidden border-b border-gray-100"
          >
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-2 px-5 py-3 text-[11px]" style={{ background: "#fafaf8" }}>
              {[
                ["← →", "Previous / next month"],
                ["Click + click", "Select date range"],
                ["⌘↩", "Save note quickly"],
                ["?", "Show / hide this panel"],
              ].map(([k, desc]) => (
                <div key={k} className="flex items-center gap-2">
                  <kbd className="px-1.5 py-0.5 rounded border font-mono text-[10px] whitespace-nowrap" style={{ borderColor: "#e0e0e0", background: "#f0ede8", color: cal.theme.accentDark }}>{k}</kbd>
                  <span className="text-gray-500">{desc}</span>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Page-flip wrapper ── */}
      <div style={{ transformStyle: "preserve-3d" }}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={pageKey}
            initial={{ rotateY: flipDir === "next" ? -8 : 8, opacity: 0, x: flipDir === "next" ? 30 : -30 }}
            animate={{ rotateY: 0, opacity: 1, x: 0 }}
            exit={{ rotateY: flipDir === "next" ? 8 : -8, opacity: 0, x: flipDir === "next" ? -30 : 30 }}
            transition={{ duration: 0.32, ease: [0.4, 0, 0.2, 1] }}
            style={{ backfaceVisibility: "hidden" }}
          >
            {/* ── Hero + Month banner ── */}
            <div className="grid grid-cols-1 md:grid-cols-2" style={{ minHeight: 240 }}>

              {/* Hero panel */}
              <div className="relative overflow-hidden group cursor-pointer" style={{ minHeight: 200 }}
                onClick={() => !uploadedImage && fileInputRef.current?.click()}>
                {uploadedImage
                  ? <img src={uploadedImage} alt="Hero" className="w-full h-full object-cover absolute inset-0" />
                  : <HeroCanvas theme={cal.theme} month={cal.curMonth} />
                }
                {/* Upload hover overlay */}
                <div
                  className="absolute inset-0 flex flex-col items-center justify-center transition-opacity duration-200"
                  style={{ background: "rgba(0,0,0,0.28)", opacity: 0 }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.opacity = "1"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.opacity = "0"; }}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <div className="text-white text-center pointer-events-none">
                    <div className="text-3xl mb-1">📷</div>
                    <div className="text-[12px] font-medium">Upload your photo</div>
                    <div className="text-[10px] opacity-75 mt-0.5">Theme auto-matches image colours</div>
                  </div>
                </div>
                <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />

                {/* Month mood badge */}
                <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium select-none"
                  style={{ background: "rgba(255,255,255,0.88)", color: cal.theme.accentDark, backdropFilter: "blur(4px)" }}>
                  <span>{mood.icon}</span>
                  <span>{mood.label}</span>
                </div>

                {uploadedImage && (
                  <button
                    className="absolute top-3 right-3 w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold transition-opacity"
                    style={{ background: "rgba(0,0,0,0.48)" }}
                    onClick={(e) => { e.stopPropagation(); setUploadedImage(null); }}
                  >✕</button>
                )}
              </div>

              {/* Month info panel */}
              <div
                className="flex flex-col justify-end p-6 md:p-8 relative overflow-hidden"
                style={{ background: cal.theme.accent }}
              >
                <div className="hidden md:block absolute left-0 top-0 bottom-0 w-8"
                  style={{ background: "white", clipPath: "polygon(0 0, 100% 0, 60% 50%, 100% 100%, 0 100%)" }} />

                <div className="md:pl-6">
                  <p className="text-white/65 text-sm tracking-widest">{cal.curYear}</p>
                  <h2
                    className="text-white tracking-wider text-3xl md:text-4xl uppercase mt-0.5 leading-tight"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 700 }}
                  >
                    {MONTHS[cal.curMonth]}
                  </h2>
                  {daysRemaining && (
                    <motion.p
                      key={daysRemaining}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-white/55 text-[11px] mt-1.5 tracking-wide"
                    >
                      {daysRemaining}
                    </motion.p>
                  )}
                </div>

                <div className="flex gap-2 mt-5 md:pl-6">
                  {[{ fn: handlePrev, label: "←" }, { fn: handleNext, label: "→" }].map(({ fn, label }) => (
                    <button key={label} type="button" onClick={fn}
                      className="w-9 h-9 rounded-lg flex items-center justify-center text-white border border-white/30 hover:bg-white/22 active:scale-95 transition-all text-sm">
                      {label}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      const t = new Date();
                      setFlipDir(
                        t.getFullYear() > cal.curYear || (t.getFullYear() === cal.curYear && t.getMonth() > cal.curMonth)
                          ? "next" : "prev"
                      );
                      cal.jumpToMonth(t.getFullYear(), t.getMonth());
                    }}
                    className="ml-auto px-3 h-9 rounded-lg flex items-center text-white/80 hover:text-white border border-white/20 hover:bg-white/15 active:scale-95 transition-all text-[11px] font-medium"
                  >
                    Today
                  </button>
                </div>
              </div>
            </div>

            {/* ── Grid + Notes ── */}
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-100">
              <div className="p-5 md:p-6">
                <CalendarGrid
                  year={cal.curYear}
                  month={cal.curMonth}
                  range={cal.range}
                  daysWithNotes={cal.daysWithNotes}
                  showHolidays={cal.showHolidays}
                  theme={cal.theme}
                  onDayClick={cal.handleDayClick}
                  directionKey={pageKey}
                />
              </div>
              <div className="p-5 md:p-6">
                <NotesPanel
                  activeTab={cal.activeNoteTab}
                  setActiveTab={cal.setActiveNoteTab}
                  noteInput={cal.noteInput}
                  setNoteInput={cal.setNoteInput}
                  notes={cal.currentNotes}
                  range={cal.range}
                  theme={cal.theme}
                  onSave={cal.saveNote}
                  onDelete={cal.deleteNote}
                />
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ── Year mini-strip ── */}
      <YearStrip
        year={cal.curYear}
        currentMonth={cal.curMonth}
        theme={cal.theme}
        notesDB={cal.notesDB}
        onMonthClick={(m) => {
          setFlipDir(m > cal.curMonth ? "next" : "prev");
          cal.jumpToMonth(cal.curYear, m);
        }}
      />

      {/* ── Theme & settings bar ── */}
      <ThemeBar
        themeIdx={cal.themeIdx}
        showHolidays={cal.showHolidays}
        onThemeChange={cal.changeTheme}
        onToggleHolidays={() => cal.setShowHolidays(!cal.showHolidays)}
      />
    </div>
  );
}
