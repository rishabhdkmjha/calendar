export type Theme = {
  id: string;
  label: string;
  accent: string;
  accentDark: string;
  accentLight: string;
  accentMid: string;
  scene: "mountain" | "lavender" | "forest" | "sunset" | "stone";
  palette: string[];
};

export type Note = {
  id: string;
  text: string;
  createdAt: string;
  key: string;
};

export type DateRange = {
  start: Date | null;
  end: Date | null;
};
