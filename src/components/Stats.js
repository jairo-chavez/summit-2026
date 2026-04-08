"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const stats = [
  { id: 1, valor: 800, sufijo: "+", label: "Asistentes" },
  { id: 2, valor: 3, sufijo: "°", label: "Edición" },
  { id: 3, valor: 20, sufijo: "+", label: "Speakers" },
  { id: 4, valor: 10, sufijo: "+", label: "Talleres" },
  { id: 5, valor: 15, sufijo: "+", label: "Patrocinadores" },
];

function useCountUp(target, duration = 2000, isVisible) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isVisible, target, duration]);

  return count;
}

function StatCard({ stat, isVisible }) {
  const count = useCountUp(stat.valor, 2000, isVisible);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center text-center p-6 rounded-xl border border-white/10 bg-#1A1545 hover:border-[#D98E04]/40 transition-all duration-300"
    >
      <span className="text-4xl md:text-5xl font-black text-[#D98E04]">
        {count}{stat.sufijo}
      </span>
      <span className="mt-2 text-sm text-white/60 uppercase tracking-widest">
        {stat.label}
      </span>
    </motion.div>
  );
}

function Stats() {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="py-20 bg-[#0D0D0D]">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">

        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-xs uppercase tracking-widest text-[#D98E04] font-semibold">
            Nuestro impacto
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-black text-white">
            El Summit en números
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {stats.map((stat) => (
            <StatCard key={stat.id} stat={stat} isVisible={isVisible} />
          ))}
        </div>

      </div>
    </section>
  );
}

export default Stats;