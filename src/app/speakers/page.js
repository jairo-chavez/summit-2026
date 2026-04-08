"use client";

import { motion } from "framer-motion";
import speakersData from "../../data/speakers.json";

const LinkedInIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

function SpeakerCard({ speaker }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative p-5 rounded-2xl border border-white/10 bg-white/5 hover:border-[#D98E04] hover:bg-[#3B2E8C]/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#D98E04]/10"
    >
      {/* Foto */}
        <div className="relative w-20 h-20  md:w-40 md:h-40 mx-auto mb-4 rounded-full overflow-hidden border-2 border-white/10 group-hover:border-[#D98E04]/60 transition-all duration-300 bg-[#3B2E8C]/50">        <img
          src={speaker.foto}
          alt={speaker.nombre}
          className="w-full h-full object-cover"
          onError={(e) => { e.target.style.display = "none"; }}
        />
      </div>

      {/* Info */}
      <div className="text-center">
        <h3 className="text-white font-bold text-sm group-hover:text-[#D98E04] transition-colors duration-300">
          {speaker.nombre}
        </h3>
        <p className="text-[#D98E04]/70 text-xs mt-1">{speaker.cargo}</p>
        <p className="text-white/40 text-xs">{speaker.empresa}</p>
      </div>

      {/* LinkedIn — aparece al hover */}
      {speaker.linkedin && (
        <div className="mt-4 flex justify-center opacity-40 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
          <a
            href={speaker.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#D98E04]/20 border border-[#D98E04]/40 text-[#D98E04] text-xs font-semibold hover:bg-[#D98E04]/30 transition-colors duration-300"
          >
            <LinkedInIcon />
            LinkedIn
          </a>
        </div>
      )}
    </motion.div>
  );
}

export default function SpeakersPage() {
  return (
    <main className="min-h-screen bg-[#0D0D0D] pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">

        {/* Header */}
        <div className="text-center mb-12">
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block mb-4 px-4 py-1.5 text-xs font-semibold rounded-full bg-white/10 border border-white/20 text-white/80 tracking-widest uppercase"
          >
            Startup Summit 2026
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-black text-white"
          >
            Nuestros <span className="text-[#D98E04]">Speakers</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-white/50 max-w-xl mx-auto"
          >
            Conoce a los referentes del ecosistema emprendedor que compartirán su experiencia en el Summit.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {speakersData.map((speaker) => (
            <SpeakerCard key={speaker.id} speaker={speaker} />
          ))}
        </div>

      </div>
    </main>
  );
}