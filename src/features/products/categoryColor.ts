const CATEGORY_PALETTE = [
  { bg: "#ede9fe", fg: "#6d28d9" },
  { bg: "#dbeafe", fg: "#1d4ed8" },
  { bg: "#dcfce7", fg: "#15803d" },
  { bg: "#fef3c7", fg: "#b45309" },
  { bg: "#fee2e2", fg: "#b91c1c" },
  { bg: "#fce7f3", fg: "#be185d" },
  { bg: "#e0f2fe", fg: "#0369a1" },
  { bg: "#f3e8ff", fg: "#7e22ce" },
  { bg: "#ecfccb", fg: "#4d7c0f" },
  { bg: "#ffedd5", fg: "#c2410c" },
] as const;

export function categoryColor(category: string) {
  let hash = 0;
  for (let i = 0; i < category.length; i++) {
    hash = (hash * 31 + category.charCodeAt(i)) >>> 0;
  }
  return CATEGORY_PALETTE[hash % CATEGORY_PALETTE.length];
}
