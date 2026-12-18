"use client";

import { useEffect, useState } from "react";

const formatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Dhaka",
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
});

/** Current time in Dhaka. Renders nothing until mounted to avoid a hydration mismatch. */
export function DhakaClock() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);

  if (!now) return <span className="inline-block w-16" aria-hidden="true" />;
  return (
    <time dateTime={now.toISOString()} className="tabular-nums">
      {formatter.format(now).toLowerCase()}
    </time>
  );
}
