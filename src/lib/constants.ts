import type { Theme } from "./types";

export const MONTHS = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December",
];

export const WEEKDAYS = ["MON","TUE","WED","THU","FRI","SAT","SUN"];

export const THEMES: Theme[] = [
  {
    id: "ocean",
    label: "Ocean",
    accent: "#1a8fe3",
    accentDark: "#0e6db3",
    accentLight: "#e6f4fd",
    accentMid: "#64b8f0",
    scene: "mountain",
    palette: ["#1a3a5c","#2d6a9f","#87ceeb","#d4e8f7","#f0f4f8"],
  },
  {
    id: "lavender",
    label: "Lavender",
    accent: "#7f77dd",
    accentDark: "#534ab7",
    accentLight: "#eeedfe",
    accentMid: "#afa9ec",
    scene: "lavender",
    palette: ["#2d1b69","#7f77dd","#c4c0f0","#eeedfe","#f8f7ff"],
  },
  {
    id: "forest",
    label: "Forest",
    accent: "#1d9e75",
    accentDark: "#0f6e56",
    accentLight: "#e1f5ee",
    accentMid: "#5dcaa5",
    scene: "forest",
    palette: ["#0d3321","#1d9e75","#7fd4b5","#c8f0e4","#edfaf5"],
  },
  {
    id: "sunset",
    label: "Sunset",
    accent: "#d85a30",
    accentDark: "#993c1d",
    accentLight: "#faece7",
    accentMid: "#f0997b",
    scene: "sunset",
    palette: ["#4a1b0c","#d85a30","#f4a47a","#fae0d0","#fdf4ef"],
  },
  {
    id: "slate",
    label: "Slate",
    accent: "#4a5568",
    accentDark: "#2d3748",
    accentLight: "#edf0f4",
    accentMid: "#8899aa",
    scene: "stone",
    palette: ["#1a202c","#4a5568","#a0aec0","#e2e8f0","#f7f8fa"],
  },
];

// key: "month-day"
export const HOLIDAYS: Record<string, string> = {
  "1-1": "New Year's Day",
  "1-26": "Republic Day",
  "3-25": "Holi",
  "4-14": "Dr. Ambedkar Jayanti",
  "5-1": "Labour Day",
  "8-15": "Independence Day",
  "10-2": "Gandhi Jayanti",
  "10-20": "Diwali",
  "12-25": "Christmas Day",
};
