export const WEEK_OPTIONS = { weekStartsOn: 0 as const };

export const weekdayShort = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export const monthThemes = [
  {
    mood: "winter calm",
    alt: "January snowfall over a quiet mountain town",
    tint: "from-[#c5d4e8]/35 via-[#9eb2cf]/22 to-[#7389a8]/32",
  },
  {
    mood: "frost and light",
    alt: "February frosty blue valley",
    tint: "from-[#c8d8ea]/36 via-[#a6bfd8]/20 to-[#7a9dbf]/32",
  },
  {
    mood: "spring rise",
    alt: "March morning mist over green hills",
    tint: "from-[#c6dec9]/35 via-[#9fbe9e]/18 to-[#6d9171]/32",
  },
  {
    mood: "fresh bloom",
    alt: "April mountain meadows with fresh greens",
    tint: "from-[#c7dfce]/34 via-[#9dbba2]/18 to-[#6b8c70]/30",
  },
  {
    mood: "bright spring",
    alt: "May sunlit valley and mountain backdrop",
    tint: "from-[#d1e4bc]/32 via-[#b2c689]/18 to-[#76925d]/30",
  },
  {
    mood: "early summer",
    alt: "June bright sky and reflective lake",
    tint: "from-[#c4dff0]/33 via-[#96b9d2]/17 to-[#5f819d]/30",
  },
  {
    mood: "peak summer",
    alt: "July sunny alpine shoreline",
    tint: "from-[#bfdaf0]/33 via-[#95b9ce]/16 to-[#5e7f92]/30",
  },
  {
    mood: "golden dusk",
    alt: "August warm late-evening mountain glow",
    tint: "from-[#e2d1ae]/34 via-[#c29f73]/20 to-[#856744]/34",
  },
  {
    mood: "early autumn",
    alt: "September cool golden valley",
    tint: "from-[#dfd3b6]/34 via-[#b89f79]/18 to-[#7f6c4d]/32",
  },
  {
    mood: "autumn amber",
    alt: "October forest ridge at golden hour",
    tint: "from-[#e0bf95]/35 via-[#bc8656]/19 to-[#875632]/34",
  },
  {
    mood: "late fall",
    alt: "November moody mountain forest",
    tint: "from-[#cec5b4]/34 via-[#9f907a]/20 to-[#6d5f52]/35",
  },
  {
    mood: "winter return",
    alt: "December icy peaks and pine valley",
    tint: "from-[#c1d1df]/35 via-[#97a8bb]/20 to-[#63778f]/33",
  },
] as const;

export const reminderOptions = [
  { label: "No reminder", value: "" },
  { label: "10 minutes before", value: "10" },
  { label: "30 minutes before", value: "30" },
  { label: "1 hour before", value: "60" },
  { label: "1 day before", value: "1440" },
];
