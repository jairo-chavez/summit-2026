"use client";

import { motion } from "framer-motion";
import data from "../../data/ring.json";

export default function RingStartupsPage() {
  return (
    <main className="min-h-screen bg-[#0D0D0D]">

      {/* Hero */}
      <section className="relative min-h-[65vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0 bg-[#211547]">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#12004f_0%,_#211547_50%,_#0D0D0D_100%)]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-white/5 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto pt-24 pb-16">
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block mb-4 px-4 py-1.5 text-xs font-semibold rounded-full bg-white/10 border border-white/20 text-white/80 tracking-widest uppercase"
          >
            Competencia · Startup Summit 2026
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black text-white leading-tight"
          >
            Ring de las <span className="text-white/60">Startups</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-lg text-white/70 max-w-2xl mx-auto"
          >
            Impulsamos y visibilizamos a las startups más innovadoras y con alto potencial de crecimiento mediante una competencia de pitch en el marco del Startup Summit Regional Huánuco.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-4"
          >
            <p className="text-white/40 text-sm mb-6">📅 Inscripciones hasta el 31 de Agosto</p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSeZchWQ_thTMLEmM1jIw3Lva5T9NiyE86nxaTVf6UDgoyMKVQ/viewform"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3 bg-white hover:bg-white/90 text-[#211547] font-semibold rounded-md transition-all duration-300"
              >
                Inscribirme
              </a>
              <a
                href="https://bit.ly/3UtKvlO"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3 border border-white/20 hover:bg-white/10 text-white font-semibold rounded-md transition-all duration-300"
              >
                Ver bases
              </a>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-[#0D0D0D] to-transparent z-10" />
      </section>

      {/* ¿Quiénes pueden participar? */}
      <section className="py-20 bg-[#0D0D0D]">
        <div className="max-w-4xl mx-auto px-6 lg:px-16">
          <div className="text-center mb-12">
            <span className="text-xs uppercase tracking-widest text-white/40 font-semibold">
              Requisitos
            </span>
            <h2 className="mt-3 text-3xl md:text-4xl font-black text-white">
              ¿Quiénes pueden <span className="text-white/60">participar?</span>
            </h2>
            <p className="mt-4 text-white/50 text-sm">Emprendimientos (Startups) que cumplan con:</p>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {data.requisitos.map((req, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-start gap-4 p-5 rounded-xl border border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/10 transition-all duration-300"
              >
                <span className="w-8 h-8 rounded-full bg-[#211547] border border-white/20 text-white flex items-center justify-center text-xs font-black flex-shrink-0">
                  {i + 1}
                </span>
                <p className="text-white/70 text-sm leading-relaxed">{req}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Beneficios */}
      <section className="py-20 bg-[#211547]/30 border-t border-white/5">
        <div className="max-w-4xl mx-auto px-6 lg:px-16">
          <div className="text-center mb-12">
            <span className="text-xs uppercase tracking-widest text-white/40 font-semibold">
              Por qué participar
            </span>
            <h2 className="mt-3 text-3xl md:text-4xl font-black text-white">
              Beneficios
            </h2>
          </div>

          <div className="space-y-3">
            {data.beneficios.map((beneficio, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-start gap-4 p-5 rounded-xl border border-white/10 bg-white/5 hover:border-white/20 transition-all duration-300"
              >
                <span className="text-white mt-0.5">✓</span>
                <p className="text-white/70 text-sm leading-relaxed">{beneficio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Premios */}
      <section className="py-20 bg-[#0D0D0D]">
        <div className="max-w-4xl mx-auto px-6 lg:px-16">
          <div className="text-center mb-12">
            <span className="text-xs uppercase tracking-widest text-white/40 font-semibold">
              Lo que puedes ganar
            </span>
            <h2 className="mt-3 text-3xl md:text-4xl font-black text-white">
              Premios
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {data.premios.map((premio, i) => (
              <motion.div
                key={premio.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-2xl border border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/10 transition-all duration-300 text-center"
              >
                <span className="text-4xl mb-4 block">{premio.icono}</span>
                <h3 className="text-white font-black text-xl mb-2">{premio.nombre}</h3>
                <p className="text-white/50 text-sm">{premio.descripcion}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Criterios de evaluación */}
      <section className="py-20 bg-[#211547]/30 border-t border-white/5">
        <div className="max-w-4xl mx-auto px-6 lg:px-16">
          <div className="text-center mb-12">
            <span className="text-xs uppercase tracking-widest text-white/40 font-semibold">
              Cómo serás evaluado
            </span>
            <h2 className="mt-3 text-3xl md:text-4xl font-black text-white">
              Criterios de Evaluación
            </h2>
          </div>

          <div className="space-y-5">
            {data.criterios.map((criterio, i) => (
              <motion.div
                key={criterio.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="flex justify-between items-center mb-2">
                  <span className="text-white font-semibold text-sm">{criterio.nombre}</span>
                  <span className="text-white/50 text-sm font-bold">{criterio.porcentaje}%</span>
                </div>
                <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${criterio.porcentaje}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: i * 0.1 }}
                    className="h-full bg-white rounded-full"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Jurados */}
      <section className="py-20 bg-[#0D0D0D]">
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          <div className="text-center mb-12">
            <span className="text-xs uppercase tracking-widest text-white/40 font-semibold">
              Panel de expertos
            </span>
            <h2 className="mt-3 text-3xl md:text-4xl font-black text-white">
              Jurados
            </h2>
          </div>

          <div className="grid grid-cols-2 min-[640px]:grid-cols-3 min-[900px]:grid-cols-4 min-[1200px]:grid-cols-6 gap-4">
            {data.jurados.map((jurado, i) => (
              <motion.div
                key={jurado.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group p-4 rounded-2xl border border-white/10 bg-white/5 hover:border-white/30 hover:bg-white/10 transition-all duration-300 text-center"
              >
                <div className="w-16 h-16 mx-auto mb-3 rounded-full overflow-hidden border-2 border-white/10 group-hover:border-white/30 transition-all duration-300 bg-[#211547]">
                  <img
                    src={jurado.foto}
                    alt={jurado.nombre}
                    className="w-full h-full object-cover"
                    onError={(e) => { e.target.style.display = "none"; }}
                  />
                </div>
                <h3 className="text-white font-bold text-xs leading-tight mb-1">
                  {jurado.nombre}
                </h3>
                <p className="text-white/40 text-[10px] leading-tight">{jurado.cargo}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 bg-[#211547]">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-black text-white mb-4"
          >
            ¿Listo para el ring?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-white/60 mb-8"
          >
            Inscribe tu startup y compite por premios, mentorías y visibilidad ante inversores.
          </motion.p>
          <motion.a
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            href="https://docs.google.com/forms/d/e/1FAIpQLSeZchWQ_thTMLEmM1jIw3Lva5T9NiyE86nxaTVf6UDgoyMKVQ/viewform"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex px-10 py-4 bg-white hover:bg-white/90 text-[#211547] font-black rounded-md transition-all duration-300 text-lg"
          >
            Inscribirme ahora →
          </motion.a>
        </div>
      </section>

    </main>
  );
}