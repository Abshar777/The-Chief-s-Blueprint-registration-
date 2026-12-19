/* ── Section config shared by header and complete pages ── */
export const SECTIONS = [
  { label: "Personal",    icon: "👤", from: 1,  to: 4  },
  { label: "Background",  icon: "📈", from: 5,  to: 7  },
  { label: "Commitment",  icon: "🔥", from: 8,  to: 8  },
  { label: "Final Check", icon: "✅", from: 9,  to: 12 },
  { label: "Chief's Q",   icon: "👑", from: 13, to: 13 },
];
export const getSection = (n: number) => SECTIONS.find(s => n >= s.from && n <= s.to);
