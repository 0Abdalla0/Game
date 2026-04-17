// src/components/Countdown.jsx
import { useState, useEffect } from "react";
import { CONFIG } from "../utils/config";

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState({ d: 0, h: 0, m: 0, s: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      const difference = +new Date(CONFIG.eventDate) - +new Date();
      if (difference > 0) {
        setTimeLeft({
          d: Math.floor(difference / (1000 * 60 * 60 * 24)),
          h: Math.floor((difference / (1000 * 60 * 60)) % 24),
          m: Math.floor((difference / 1000 / 60) % 60),
          s: Math.floor((difference / 1000) % 60),
        });
      }
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex gap-4 font-mono text-center">
      {Object.entries(timeLeft).map(([unit, value]) => (
        <div
          key={unit}
          className="bg-gray-900 border-b-4 border-cyan-500 p-4 w-20"
        >
          <div className="text-3xl font-bold">{value}</div>
          <div className="text-xs uppercase opacity-60">{unit}</div>
        </div>
      ))}
    </div>
  );
}
