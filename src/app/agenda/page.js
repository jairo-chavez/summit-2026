"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import agendaData from "../../data/agenda.json";

const tipoConfig = {
  conferencia: { label: "Conferencia", color: "bg-[#3B2E8C]/30 text-purple-300 border-purple-500/30" },
  taller:      { label: "Taller",      color: "bg-blue-900/30 text-blue-300 border-blue-500/30" },
  pitch:       { label: "Pitch",       color: "bg-[#D98E04]/20 text-[#F2AE30] border-[#D98E04]/30" },
  panel:       { label: "Panel",       color: "bg-green-900/30 text-green-300 border-green-500/30" },
  networking:  { label: "Networking",  color: "bg-pink-900/30 text-pink-300 border-pink-500/30" },
};

function MapEmbed({ lat, lng, ubicacion }) {
  const src = `https://www.google.com/maps?q=${lat},${lng}&output=embed`;
  return (
    <div className="mt-3 rounded-xl overflow-hidden border border-white/10">
      <div className="px-3 py-2 bg-white/5 flex items-center gap-2">
        <span className="text-sm">📍</span>
        <span className="text-xs text-white/60">{ubicacion}</span>
      </div>
      <iframe
        src={src}
        width="100%"
        height="200"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="w-full"
      />
    </div>
  );
}

function CuposBar({ cupos, cuposDisponibles }) {
  const porcentaje = Math.round((cuposDisponibles / cupos) * 100);
  const color =
    porcentaje > 50 ? "bg-green-500" :
    porcentaje > 20 ? "bg-[#D98E04]" : "bg-red-500";

  return (
    <div className="mt-3">
      <div className="flex justify-between text-xs text-white/50 mb-1">
        <span>Cupos disponibles</span>
        <span className={porcentaje <= 20 ? "text-red-400 font-semibold" : "text-white/50"}>
          {cuposDisponibles} / {cupos}
        </span>
      </div>
      <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full ${color} transition-all duration-500`}
          style={{ width: `${porcentaje}%` }}
        />
      </div>
    </div>
  );
}

function ActividadCard({ actividad, onClick }) {
  const tipo = tipoConfig[actividad.tipo] || { label: actividad.tipo, color: "bg-white/10 text-white/60 border-white/20" };
  const porcentaje = Math.round((actividad.cuposDisponibles / actividad.cupos) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      onClick={onClick}
      className="cursor-pointer p-5 rounded-xl border border-white/10 bg-white/5 hover:border-[#D98E04]/40 hover:bg-white/10 transition-all duration-300 group"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <span className={`px-2 py-1 text-[10px] uppercase font-bold rounded border ${tipo.color}`}>
          {tipo.label}
        </span>
        <span className="text-xs text-[#D98E04] font-semibold flex-shrink-0">
          {actividad.horario}
        </span>
      </div>

      {/* Título */}
      <h3 className="text-white font-bold text-sm md:text-base mb-2 group-hover:text-[#D98E04] transition-colors duration-300">
        {actividad.titulo}
      </h3>

      {/* Descripción corta */}
      <p className="text-white/50 text-xs line-clamp-2 mb-3">
        {actividad.descripcion}
      </p>

      {/* Info row */}
      <div className="flex flex-wrap gap-3 text-xs text-white/40">
        {actividad.speaker && (
          <span className="flex items-center gap-1">
            🎤 {actividad.speaker}
          </span>
        )}
        <span className="flex items-center gap-1">
          {actividad.modalidad === "presencial" && "🏢"}
          {actividad.modalidad === "virtual" && "💻"}
          {actividad.modalidad === "híbrido" && "🌐"}
          <span className="capitalize">{actividad.modalidad}</span>
        </span>
        {actividad.ubicacion && (
          <span className="flex items-center gap-1">
            📍 {actividad.ubicacion}
          </span>
        )}
      </div>

      {/* Cupos */}
      <CuposBar cupos={actividad.cupos} cuposDisponibles={actividad.cuposDisponibles} />

      {/* Ver más */}
      <p className="mt-3 text-xs text-[#D98E04]/60 group-hover:text-[#D98E04] transition-colors duration-300 text-right">
        Ver detalles →
      </p>
    </motion.div>
  );
}

function ActividadModal({ actividad, onClose }) {
  const tipo = tipoConfig[actividad.tipo] || { label: actividad.tipo, color: "bg-white/10 text-white/60 border-white/20" };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-[#1A1545] border border-white/10 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
      >
        {/* Header modal */}
        <div className="p-6 border-b border-white/10 flex items-start justify-between gap-4">
          <div>
            <span className={`px-2 py-1 text-[10px] uppercase font-bold rounded border ${tipo.color} mb-3 inline-block`}>
              {tipo.label}
            </span>
            <h2 className="text-xl font-black text-white">{actividad.titulo}</h2>
          </div>
          <button
            onClick={onClose}
            className="flex-shrink-0 w-8 h-8 rounded-full border border-white/20 text-white/50 hover:text-white hover:border-white/50 flex items-center justify-center transition"
          >
            ✕
          </button>
        </div>

        {/* Contenido */}
        <div className="p-6 space-y-5">

          {/* Descripción */}
          <p className="text-white/70 text-sm leading-relaxed">
            {actividad.descripcion}
          </p>

          {/* Detalles */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-xl bg-white/5 border border-white/10">
              <p className="text-xs text-white/40 mb-1">Horario</p>
              <p className="text-white font-semibold text-sm">🕐 {actividad.horario}</p>
            </div>
            <div className="p-3 rounded-xl bg-white/5 border border-white/10">
              <p className="text-xs text-white/40 mb-1">Modalidad</p>
              <p className="text-white font-semibold text-sm capitalize">
                {actividad.modalidad === "presencial" && "🏢 "}
                {actividad.modalidad === "virtual" && "💻 "}
                {actividad.modalidad === "híbrido" && "🌐 "}
                {actividad.modalidad}
              </p>
            </div>
            {actividad.speaker && (
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 col-span-2">
                <p className="text-xs text-white/40 mb-1">Speaker / Ponente</p>
                <p className="text-white font-semibold text-sm">🎤 {actividad.speaker}</p>
              </div>
            )}
          </div>

          {/* Link virtual */}
          {(actividad.modalidad === "virtual" || actividad.modalidad === "híbrido") && actividad.linkVirtual && (
            <div className="p-4 rounded-xl bg-[#3B2E8C]/30 border border-[#3B2E8C]/50">
              <p className="text-xs text-white/40 mb-2">Link de acceso virtual</p>
              <a
                href={actividad.linkVirtual}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#D98E04] hover:text-[#F2AE30] text-sm font-semibold break-all transition-colors"
              >
                💻 {actividad.linkVirtual}
              </a>
            </div>
          )}

          {/* Mapa */}
          {actividad.lat && actividad.lng && (
            <MapEmbed lat={actividad.lat} lng={actividad.lng} ubicacion={actividad.ubicacion} />
          )}

          {/* Cupos */}
          <div className="p-4 rounded-xl bg-white/5 border border-white/10">
            <CuposBar cupos={actividad.cupos} cuposDisponibles={actividad.cuposDisponibles} />
          </div>

          {/* CTA */}
          <button
            onClick={onClose}
            className="w-full py-3 bg-[#D98E04] hover:bg-[#F2AE30] text-white font-semibold rounded-xl transition-colors duration-300"
          >
            Reservar mi lugar
          </button>

        </div>
      </motion.div>
    </motion.div>
  );
}

export default function AgendaPage() {
  const [diaActivo, setDiaActivo] = useState(0);
  const [actividadSeleccionada, setActividadSeleccionada] = useState(null);

  const dia = agendaData[diaActivo];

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
            Agenda del <span className="text-[#D98E04]">Evento</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-white/50 max-w-xl mx-auto"
          >
            Explora todas las actividades del Summit. Haz clic en cada actividad para ver los detalles completos.
          </motion.p>
        </div>

        {/* Tabs de días */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {agendaData.map((dia, i) => (
            <button
              key={dia.id}
              onClick={() => setDiaActivo(i)}
              className={`px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 border ${
                diaActivo === i
                  ? "bg-[#3B2E8C] text-white border-[#3B2E8C]"
                  : "bg-transparent text-white/50 border-white/10 hover:border-[#D98E04]/50 hover:text-[#D98E04]"
              }`}
            >
              <span className="block text-xs opacity-70">{dia.dia}</span>
              <span className="block">{dia.fecha.split(" ").slice(0, 2).join(" ")}</span>
            </button>
          ))}
        </motion.div>

        {/* Actividades */}
        <AnimatePresence mode="wait">
          <motion.div
            key={diaActivo}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {dia.actividades.map((actividad) => (
              <ActividadCard
                key={actividad.id}
                actividad={actividad}
                onClick={() => setActividadSeleccionada(actividad)}
              />
            ))}
          </motion.div>
        </AnimatePresence>

      </div>

      {/* Modal */}
      <AnimatePresence>
        {actividadSeleccionada && (
          <ActividadModal
            actividad={actividadSeleccionada}
            onClose={() => setActividadSeleccionada(null)}
          />
        )}
      </AnimatePresence>
    </main>
  );
}