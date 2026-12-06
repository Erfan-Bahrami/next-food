"use client";

import { useEffect, useState } from "react";

export default function Countdown() {
  const [time, setTime] = useState(8 * 3600 + 45 * 60 + 30);

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(prev => Math.max(prev - 1, 0));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const hours = Math.floor(time / 3600);
  const minutes = Math.floor((time % 3600) / 60);
  const seconds = time % 60;

  return (
    <div className="cdwrap">
      <div className="cditem">
        <span className="cdnum">{String(hours).padStart(2, "0")}</span>
        <span className="cdlbl">Hours</span>
      </div>

      <div className="cditem">
        <span className="cdnum">{String(minutes).padStart(2, "0")}</span>
        <span className="cdlbl">Minutes</span>
      </div>

      <div className="cditem">
        <span className="cdnum">{String(seconds).padStart(2, "0")}</span>
        <span className="cdlbl">Seconds</span>
      </div>
    </div>
  );
}