"use client";

import { useEffect, useState } from "react";

const TIME_FORMATTER = new Intl.DateTimeFormat("en-GB", {
  timeZone: "America/Sao_Paulo",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

export function LiveClock({ className }: { className?: string }) {
  const [time, setTime] = useState<string>("--:--:--");

  useEffect(() => {
    const update = () => setTime(TIME_FORMATTER.format(new Date()));
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className={className}>
      <span
        className="inline-block size-1.5 bg-white align-middle motion-safe:animate-pulse"
        aria-hidden="true"
      />{" "}
      <span className="tabular-nums">{time} BRT</span>
    </span>
  );
}
