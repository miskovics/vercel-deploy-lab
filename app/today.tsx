"use client";

export function Today() {
  const today = new Date().toLocaleDateString(undefined, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  // The server and browser can be in different timezones (or locales),
  // so the rendered text may legitimately differ during hydration.
  return <time suppressHydrationWarning>{today}</time>;
}
