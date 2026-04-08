"use client";

import { useState, useEffect } from "react";

function Countdown() {
  const targetDate = new Date("2026-06-15T08:00:00");

  const calculateTimeLeft = () => {
    const difference = targetDate - new Date();
    if (difference <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const units = [
    { label: "Días", value: timeLeft.days },
    { label: "Horas", value: timeLeft.hours },
    { label: "Minutos", value: timeLeft.minutes },
    { label: "Segundos", value: timeLeft.seconds },
  ];

  return (
    <div className="grid grid-cols-2 md:flex md:flex-row items-center justify-center gap-3 md:gap-6">
      {units.map((unit, i) => (
        <div key={unit.label} className="flex items-center gap-3 md:gap-4">
          <div className="flex flex-col items-center">
            <div className="w-14 h-14 md:w-18 md:h-18 xl:w-24 xl:h-24 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center">
              <span className="text-xl md:text-2xl font-bold text-white">
                {String(unit.value).padStart(2, "0")}
              </span>
            </div>
            <span className="mt-1.5 text-[10px] md:text-xs text-white/60 uppercase tracking-widest">
              {unit.label}
            </span>
          </div>
          {/* Separador solo en desktop */}
          {i < units.length - 1 && (
            <span className="hidden md:block text-xl font-bold text-[#D98E04] mb-4">:</span>
          )}
        </div>
      ))}
    </div>
  );
}

export default Countdown;