export const OFFICIAL_NOTE = {
  label: "公式note",
  url: "https://note.com/qring",
} as const;

export const OFFICIAL_NOTE_ANNOUNCEMENT = {
  date: "2026.12.08",
  cat: "NEWS",
  title: "公式noteを開設しました",
  body: "日々の気づきや、暮らし、社会について感じたことを公式noteに綴っています。",
  link: OFFICIAL_NOTE,
} as const;
