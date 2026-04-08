# Wall Calendar — Interactive React Component

A polished, production-grade interactive wall calendar built with **Next.js 14**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

---

## Features

### Core
- **Wall calendar aesthetic** — spiral binding, hero image panel, chevron divider, month banner
- **Day range selector** — click a start date, then an end date; visual states for start/end/in-between days
- **Integrated notes** — per-month notes and per-range notes, persisted to `localStorage`
- **Fully responsive** — stacked layout on mobile, side-by-side on desktop

### Bonus / Stand-out
- **5 colour themes** — Ocean, Lavender, Forest, Sunset, Stone
- **Generative hero art** — Canvas 2D scene redraws per theme (mountains, lavender fields, forest, sunset, stone ridge)
- **Framer Motion animations** — month slides in/out on navigation, notes animate in/out
- **Indian public holidays** — toggleable markers with tooltip names
- **Note dot indicators** — days with saved notes show a small accent dot
- **Today indicator** — subtle dot beneath today's date
- **⌘↩ shortcut** — save notes from keyboard
- **Theme persistence** — chosen theme saved to `localStorage`

---

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
git clone <your-repo-url>
cd wall-calendar
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for production

```bash
npm run build
npm start
```

---

## Project Structure

```
src/
├── app/
│   ├── layout.tsx        # Root layout + Google Fonts
│   ├── page.tsx          # Entry page
│   └── globals.css       # Tailwind base + global styles
├── components/
│   ├── WallCalendar.tsx  # Top-level calendar shell
│   ├── HeroCanvas.tsx    # Generative Canvas 2D hero art
│   ├── CalendarGrid.tsx  # Month grid with day cells
│   ├── DayCell.tsx       # Individual day button
│   ├── NotesPanel.tsx    # Notes input + list
│   └── ThemeBar.tsx      # Theme switcher + holidays toggle
├── hooks/
│   └── useCalendar.ts    # All calendar state logic
└── lib/
    ├── types.ts           # Shared TypeScript types
    ├── constants.ts       # Themes, months, holidays
    └── dateUtils.ts       # Pure date helper functions
```

---

## Design Decisions

- **Playfair Display** for the month name — gives the physical calendar feel
- **DM Sans** for body text — clean, modern, pairs well with the serif display
- Canvas 2D (not a static image) for the hero so the art adapts to the theme in real time
- All state is self-contained in `useCalendar` hook — components are pure/presentational
- Notes keyed by `month_YYYY-M` or `range_YYYY-MM-DD_YYYY-MM-DD` so month and range notes never collide
- `localStorage` for persistence (no backend required per spec)

---

## Deployment

Deploy instantly to Vercel:

```bash
npm i -g vercel
vercel
```

Or push to GitHub and import at [vercel.com/new](https://vercel.com/new).
