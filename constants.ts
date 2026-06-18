const DEFAULT_EMOJIS = [
  "😀",
  "🔥",
  "📚",
  "🚀",
  "💯",
  "✨",
  "😎",
  "🎉",
  "❤️",
  "😂",
  "👍",
  "🌟",
  "🤖",
  "🎮",
  "⚡",
  "🧠",
  "🌍",
  "🏆",
  "🥇"
];

const CATEGORIES = [
  {
    value: "health",
    label: "Health",
    color: "bg-[hsl(var(--category-health))]",
  },
  {
    value: "personal",
    label: "Personal",
    color: "bg-[hsl(var(--category-personal))]",
  },
  { value: "family", label: "Family", color: "bg-[hsl(var(--category-family))]" },
  {
    value: "shopping",
    label: "Shopping",
    color: "bg-[hsl(var(--category-shopping))]",
  },
  {
    value: "education",
    label: "Education",
    color: "bg-[hsl(var(--category-education))]",
  },
  { value: "work", label: "Work", color: "bg-[hsl(var(--category-work))]" },
];

const COMPLETION_FILTER = [
  { label: "All Status", value: "all" },
  { label: "Complete", value: "complete" },
  { label: "Incomplete", value: "incomplete" },
];

export { DEFAULT_EMOJIS, CATEGORIES, COMPLETION_FILTER };
