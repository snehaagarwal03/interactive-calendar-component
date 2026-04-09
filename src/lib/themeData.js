// themeData.js
// Stores all monthly themes and holiday overrides

export const monthThemes = {
  0:  { name: "January",   query: "frozen mountain peaks winter",    palette: { primary: "#1e3a5f", accent: "#7eb8d4", text: "#f8fafc" } },
  1:  { name: "February",  query: "cherry blossom misty street",     palette: { primary: "#6d2b3d", accent: "#f2a7bb", text: "#fff1f2" } },
  2:  { name: "March",     query: "spring crocus fields Ireland",    palette: { primary: "#2d4a1e", accent: "#a8c97f", text: "#f7fee7" } },
  3:  { name: "April",     query: "tulip fields pink spring",        palette: { primary: "#5c3d6e", accent: "#f7c5d5", text: "#faf5ff" } },
  4:  { name: "May",       query: "wildflower meadow golden hour",   palette: { primary: "#5a3e1b", accent: "#d4a843", text: "#fefce8" } },
  5:  { name: "June",      query: "coastal cliffs sunset summer",    palette: { primary: "#1a3a5c", accent: "#f4845f", text: "#f0f9ff" } },
  6:  { name: "July",      query: "ocean waves night stars camping", palette: { primary: "#0d2137", accent: "#4a9eca", text: "#e0f2fe" } },
  7:  { name: "August",    query: "sunflower field harvest amber",   palette: { primary: "#4a2c0a", accent: "#e8a020", text: "#fffbeb" } },
  8:  { name: "September", query: "autumn vineyard foggy morning",   palette: { primary: "#3b2a1a", accent: "#c0622a", text: "#ffedd5" } },
  9:  { name: "October",   query: "autumn forest orange red canopy", palette: { primary: "#2a1205", accent: "#d4541a", text: "#fff7ed" } },
  10: { name: "November",  query: "bare trees fog lighthouse grey",  palette: { primary: "#1a2a35", accent: "#5a8a9f", text: "#f8fafc" } },
  11: { name: "December",  query: "snowfall city night lights",      palette: { primary: "#0a1628", accent: "#c9a84c", text: "#f1f5f9" } },
};

// Hardcoded explicit dates. For a real app, logic would calculate lunar holidays yearly.
export const festivals = {
  "2026-01-01": {
    name: "New Year's Day",
    query: "new+year+fireworks+cityscape+midnight",
    palette: { bg: "#0a0a1a", primary: "#1a1a3e", accent: "#ffd700", text: "#ffffff" },
    particles: "confetti",
    notesPlaceholder: "New Year resolutions, fresh plans...",
    icon: "🎆"
  },
  "2026-01-26": {
    name: "Republic Day",
    query: "india+republic+day+parade+monument",
    palette: { bg: "#fff7f0", primary: "#FF9933", accent: "#138808", text: "#111111" },
    particles: "tricolor",
    notesPlaceholder: "Republic Day reflections...",
    icon: "🇮🇳"
  },
  "2026-03-03": { // Approximate Holi 2026
    name: "Holi",
    query: "holi+festival+colors+powder",
    palette: { bg: "#ffffff", primary: "#e91e63", accent: "#9c27b0", text: "#333333" },
    particles: "rainbow_splash",
    notesPlaceholder: "Holi celebrations, sweets, playing with colors...",
    icon: "🌈"
  },
  "2026-08-15": {
    name: "Independence Day",
    query: "india+flag+red+fort+sky",
    palette: { bg: "#fdfdfd", primary: "#FF9933", accent: "#138808", text: "#222222" },
    particles: "tricolor",
    notesPlaceholder: "Independence Day flag hoisting...",
    icon: "🇮🇳"
  },
  "2026-11-08": { // Approximate Diwali 2026
    name: "Diwali",
    query: "diwali+diyas+fireworks+rangoli+night",
    palette: { bg: "#1a0a00", primary: "#2d1500", accent: "#f5a623", text: "#fff3e0" },
    particles: "sparkles",
    notesPlaceholder: "Diwali gifts, cleaning, sweets, family plans...",
    icon: "🪔"
  },
  "2026-12-25": {
    name: "Christmas",
    query: "christmas+tree+snow+lights",
    palette: { bg: "#fefefe", primary: "#0b4619", accent: "#d32f2f", text: "#2d3748" },
    particles: "snow",
    notesPlaceholder: "Christmas tree, carols, presents...",
    icon: "🎄"
  }
};
