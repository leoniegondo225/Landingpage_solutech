export type IconName =
  | "arrow-right"
  | "arrow-up-right"
  | "chevron-down"
  | "plus"
  | "minus"
  | "star"
  | "quote"
  | "check"
  | "menu"
  | "close"
  | "mail"
  | "share"
  | "globe"
  | "play"
  | "home"
  | "book"
  | "users"
  | "trending-up"
  | "award";

const paths: Record<IconName, React.ReactNode> = {
  "arrow-right": <path d="M3 12h18M13 6l6 6-6 6" />,
  "arrow-up-right": <path d="M6 18L18 6M8 6h10v10" />,
  "chevron-down": <path d="M5 8l7 7 7-7" />,
  plus: <path d="M12 4v16M4 12h16" />,
  minus: <path d="M4 12h16" />,
  star: (
    <path d="M12 2.5l2.9 6.6 7.1.7-5.4 4.7 1.6 7-6.2-3.8-6.2 3.8 1.6-7L2 9.8l7.1-.7L12 2.5z" />
  ),
  quote: (
    <>
      <path d="M6 7h4.5v5.5c0 2.8-1.8 4.6-4.5 4.9v-2c1.4-.2 2.5-1 2.5-2.4H6V7z" />
      <path d="M14 7h4.5v5.5c0 2.8-1.8 4.6-4.5 4.9v-2c1.4-.2 2.5-1 2.5-2.4H14V7z" />
    </>
  ),
  check: <path d="M4 12.5l4.5 4.5L20 6" />,
  menu: <path d="M3 6h18M3 12h18M3 18h18" />,
  close: <path d="M5 5l14 14M19 5L5 19" />,
  mail: (
    <>
      <path d="M3 5h18v14H3V5z" />
      <path d="M3.5 6l8.5 7 8.5-7" />
    </>
  ),
  share: (
    <>
      <path d="M12 3v12M12 3l4 4M12 3L8 7" />
      <path d="M5 12v7a1 1 0 001 1h12a1 1 0 001-1v-7" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3c2.4 2.5 3.8 5.7 3.8 9s-1.4 6.5-3.8 9c-2.4-2.5-3.8-5.7-3.8-9s1.4-6.5 3.8-9z" />
    </>
  ),
  play: <path d="M7 4l13 8-13 8V4z" />,
  home: (
    <>
      <path d="M4 11.5L12 4l8 7.5" />
      <path d="M6 10v10h12V10" />
    </>
  ),
  book: (
    <>
      <path d="M4 5h6.5A2.5 2.5 0 0113 7.5V20a2.5 2.5 0 00-2.5-1.5H4V5z" />
      <path d="M20 5h-6.5A2.5 2.5 0 0011 7.5V20a2.5 2.5 0 012.5-1.5H20V5z" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M2.5 20v-1a6 6 0 016-6h1a6 6 0 016 6v1" />
      <circle cx="17.5" cy="7.5" r="2.4" />
      <path d="M16.3 4.4a3 3 0 010 5.9" />
      <path d="M17 12.3a5.3 5.3 0 014.5 5.2V20" />
    </>
  ),
  "trending-up": (
    <>
      <path d="M3 17l6-6 4 4 8-8" />
      <path d="M15 6.5h6V12.5" />
    </>
  ),
  award: (
    <>
      <circle cx="12" cy="8" r="5" />
      <path d="M8.7 12.6L6.5 21l5.5-3.2 5.5 3.2-2.2-8.4" />
    </>
  ),
};

export default function Icon({
  name,
  className = "w-5 h-5",
  strokeWidth = 1.6,
}: {
  name: IconName;
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="square"
      strokeLinejoin="miter"
      className={className}
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}
