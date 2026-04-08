"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Countdown from "./Countdown";

function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden py-24 md:pt-28 2xl:pt-0">

      {/* OPCIÓN 1: Imagen de fondo con overlay (ACTIVA) */}
      

      {/* OPCIÓN 2: Solo gradiente morado (COMENTADA) */}
       <div className="absolute inset-0 z-0 bg-[#3B2E8C]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#5B4AC4_0%,_#3B2E8C_50%,_#0D0D0D_100%)]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#D98E04]/10 rounded-full blur-3xl" />
      </div> 

      {/* Contenido */}
      <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-4xl mx-auto w-full">

        {/* Badge */}
        <motion.span
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-block mb-4 md:mt-6 xl:mt-0 px-6 py-1 text-xs font-semibold rounded-full bg-white/10 border border-white/20 text-white/80 tracking-widest uppercase"
        >
          15 de Junio · Huánuco, Perú
        </motion.span>

        {/* Título */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-black text-white leading-tight "
        >
          Startup{" "}
          <span className="text-[#D98E04]">Summit</span>
        </motion.h1>

        {/* Descripción */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-4 text-base md:text-xl text-white/70 max-w-2xl"
        >
          El evento de startups más importante de la región Huánuco. Conecta, aprende e innova con los mejores referentes del ecosistema emprendedor.
        </motion.p>

        {/* Botones */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-6 flex flex-wrap items-center justify-center gap-3"
        >
          <Link
            href="/registro"
            className="px-8 py-3 bg-[#D98E04] hover:bg-[#F2AE30] text-white font-semibold rounded-md transition-colors duration-300"
          >
            Regístrate
          </Link>
          <Link
            href="/agenda"
            className="px-8 py-3 border border-white/20 hover:bg-white/10 text-white font-semibold rounded-md transition-colors duration-300"
          >
            Ver Agenda
          </Link>
        </motion.div>

        {/* Countdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-10 md:mt-8"
        >
          <p className="text-white/40 text-xs uppercase tracking-widest mb-6">
            El evento comienza en
          </p>
          <Countdown />
        </motion.div>

      </div>

      {/* Gradiente inferior */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#0D0D0D] to-transparent z-10" />

    </section>
  );
}

export default Hero;