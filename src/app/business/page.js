"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import data from "../../data/business.json";

export default function BusinessGamePage() {
  const [categoriaActiva, setCategoriaActiva] = useState(0);

  return (
    <main className="min-h-screen bg-[#0D0D0D]">

      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0 bg-[#0D0D0D]">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#04B2D9_0%,_#0D0D0D_70%)] opacity-20" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#F2E205]/10 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto pt-24 pb-16">
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block mb-4 px-4 py-1.5 text-xs font-semibold rounded-full bg-[#04B2D9]/10 border border-[#04B2D9]/30 text-[#04B2D9] tracking-widest uppercase"
          >
            Competencia · Startup Summit 2026
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black text-white leading-tight"
          >
            Business <span className="text-[#04B2D9]">Game</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-lg text-white/70 max-w-2xl mx-auto"
          >
            Un concurso basado en un juego de mesa empresarial donde pondrás a prueba tus habilidades en toma de decisiones, negociación y gestión financiera.
          </motion.p>

          <motion.a
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            href="#categorias"
            className="inline-flex mt-8 px-8 py-3 bg-[#04B2D9] hover:bg-[#F2E205] hover:text-[#0D0D0D] text-white font-semibold rounded-md transition-all duration-300"
          >
            Ver categorías
          </motion.a>
        </div>

        <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-[#0D0D0D] to-transparent z-10" />
      </section>

      {/* Categorías */}
      <section id="categorias" className="py-20 bg-[#0D0D0D]">
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          <div className="text-center mb-12">
            <span className="text-xs uppercase tracking-widest text-[#04B2D9] font-semibold">
              Participa
            </span>
            <h2 className="mt-3 text-3xl md:text-4xl font-black text-white">
              Categorías
            </h2>
          </div>

          {/* Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {data.categorias.map((cat, i) => (
              <button
                key={cat.id}
                onClick={() => setCategoriaActiva(i)}
                className={`px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 border ${
                  categoriaActiva === i
                    ? "bg-[#04B2D9] text-white border-[#04B2D9]"
                    : "bg-transparent text-white/50 border-white/10 hover:border-[#04B2D9]/50 hover:text-[#04B2D9]"
                }`}
              >
                {cat.nombre}
              </button>
            ))}
          </div>

          {/* Contenido categoría activa */}
          <motion.div
            key={categoriaActiva}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="max-w-3xl mx-auto p-8 rounded-2xl border border-[#04B2D9]/20 bg-[#04B2D9]/5"
          >
            <h3 className="text-xl font-black text-white mb-6">
              {data.categorias[categoriaActiva].nombre}
            </h3>

            <div className="space-y-3 mb-8">
              {data.categorias[categoriaActiva].requisitos.map((req, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-[#04B2D9]/20 border border-[#04B2D9]/40 text-[#04B2D9] flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <p className="text-white/70 text-sm">{req}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={data.categorias[categoriaActiva].basesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2.5 border border-[#04B2D9]/40 hover:border-[#04B2D9] text-[#04B2D9] text-sm font-semibold rounded-md transition-all duration-300"
              >
                Ver bases
              </a>
              <a
                href={data.categorias[categoriaActiva].inscripcionUrl}
                className="px-6 py-2.5 bg-[#04B2D9] hover:bg-[#F2E205] hover:text-[#0D0D0D] text-white text-sm font-semibold rounded-md transition-all duration-300"
              >
                Inscribirme
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Premios */}
      <section className="py-20 bg-[#04B2D9]/5 border-t border-[#04B2D9]/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          <div className="text-center mb-12">
            <span className="text-xs uppercase tracking-widest text-[#04B2D9] font-semibold">
              Lo que puedes ganar
            </span>
            <h2 className="mt-3 text-3xl md:text-4xl font-black text-white">
              Premios
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {data.premios.map((premio, i) => (
              <motion.div
                key={premio.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-2xl border border-[#04B2D9]/20 bg-[#0D0D0D] hover:border-[#04B2D9]/50 transition-all duration-300"
              >
                {/* Header card */}
                <div className="flex items-center gap-3 mb-4 pb-4 border-b border-white/10">
                  <div className="w-10 h-10 rounded-xl bg-[#04B2D9]/20 border border-[#04B2D9]/30 flex items-center justify-center">
                    <span className="text-lg">🏆</span>
                  </div>
                  <h3 className="text-white font-black text-base">
                    {premio.categoria}
                  </h3>
                </div>

                <p className="text-white/40 text-xs mb-5 pb-4 border-b border-white/10">
                  Institución: {premio.institucion}
                </p>

                <div className="space-y-3">
                  {premio.estudiantes.map((est, j) => (
                    <div key={j} className="flex items-start gap-3">
                      <span className={`text-xs font-black px-2 py-0.5 rounded flex-shrink-0 ${
                        j === 0 ? "bg-[#F2E205]/20 text-[#F2E205]" :
                        j === 1 ? "bg-[#F2F2F2]/10 text-[#F2F2F2]/60" :
                        j === 2 ? "bg-[#F2CB05]/10 text-[#F2CB05]/60" :
                        "bg-white/5 text-white/30"
                      }`}>
                        {est.lugar}
                      </span>
                      <p className="text-white/60 text-xs leading-relaxed">{est.premio}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Proceso / Timeline */}
      <section className="py-20 bg-[#0D0D0D]">
        <div className="max-w-3xl mx-auto px-6 lg:px-16">
          <div className="text-center mb-12">
            <span className="text-xs uppercase tracking-widest text-[#04B2D9] font-semibold">
              Cómo funciona
            </span>
            <h2 className="mt-3 text-3xl md:text-4xl font-black text-white">
              Proceso
            </h2>
          </div>

          <div className="relative">
            {/* Línea vertical */}
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-[#04B2D9]/20" />

            <div className="space-y-8">
              {data.proceso.map((paso, i) => (
                <motion.div
                  key={paso.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-6"
                >
                  {/* Número */}
                  <div className="w-12 h-12 rounded-full bg-[#04B2D9]/20 border-2 border-[#04B2D9] flex items-center justify-center flex-shrink-0 z-10">
                    <span className="text-[#04B2D9] font-black text-sm">{paso.id}</span>
                  </div>

                  {/* Contenido */}
                  <div className="flex-1 pb-8">
                    <h3 className="text-white font-black text-lg mb-3">{paso.paso}</h3>
                    <div className="space-y-2">
                      {paso.detalles.map((detalle, j) => (
                        <p key={j} className="text-white/60 text-sm flex items-start gap-2">
                          <span className="text-[#04B2D9] mt-1">→</span>
                          {detalle}
                        </p>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}