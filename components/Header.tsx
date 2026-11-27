"use client";

import { formatLongDate, greetingFor } from "@/lib/format";
import { useIsClient } from "@/lib/useTasks";
import { CalendarIcon, CheckIcon } from "./Icons";

export default function Header() {
  // The date/greeting depend on the user's clock and locale, so they are only
  // rendered in the browser to avoid a server/client hydration mismatch.
  const isClient = useIsClient();
  const now = isClient ? new Date() : null;

  return (
    <header className="header">
      <div className="header__brand">
        <span className="header__logo" aria-hidden="true">
          <CheckIcon size={20} strokeWidth={3} />
        </span>
        <span className="header__name">TaskFlow</span>
      </div>

      <div className="header__date" aria-live="polite">
        <CalendarIcon size={16} />
        {now ? <time dateTime={now.toISOString().slice(0, 10)}>{formatLongDate(now)}</time> : <span className="skeleton skeleton--text" />}
      </div>

      <div className="header__hero">
        <p className="header__greeting">{now ? `${greetingFor(now)} 👋` : " "}</p>
        <h1 className="header__title">Stay organized. Get things done.</h1>
      </div>
    </header>
  );
}
