"use client";

import { motion } from "framer-motion";

const patrocinadores = [
  { id: 1, nombre: "Patrocinador 1" },
  { id: 2, nombre: "Patrocinador 2" },
  { id: 3, nombre: "Patrocinador 3" },
  { id: 4, nombre: "Patrocinador 4" },
  { id: 5, nombre: "Patrocinador 5" },
  { id: 6, nombre: "Patrocinador 6" },
];

const aliados = [
  { id: 1, nombre: "Aliado 1" },
  { id: 2, nombre: "Aliado 2" },
  { id: 3, nombre: "Aliado 3" },
  { id: 4, nombre: "Aliado 4" },
  { id: 5, nombre: "Aliado 5" },
  { id: 6, nombre: "Aliado 6" },
];

function LogoCard({ nombre, logo }) {
  return (
    <div className="flex-shrink-0 w-40 h-20 mx-4 rounded-xl border border-white/10 bg-white/5 hover:border-[#D98E04]/40 hover:bg-white/10 transition-all duration-300 flex items-center justify-center">
      <img src={logo} alt={nombre} className="w-24 h-12 object-contain" />
    </div>
  );
}

function CarruselFila({ items, direccion = "izquierda" }) {
  const duplicados = [...items, ...items, ...items];
  const animacion =
    direccion === "izquierda"
      ? { x: ["0%", "-50%"] }
      : { x: ["-50%", "0%"] };

  return (
    <div className="relative overflow-hidden">
      <div className="absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-[#0D0D0D] to-transparent z-10" />
      <div className="absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-[#0D0D0D] to-transparent z-10" />
      <motion.div
        className="flex"
        animate={animacion}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
      >
        {duplicados.map((item, i) => (
          <LogoCard key={i} nombre={item.nombre} />
        ))}
      </motion.div>
    </div>
  );
}

function Sponsors() {
  return (
    <section className="py-20 bg-[#0D0D0D] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-16 mb-12 text-center">
        <span className="text-xs uppercase tracking-widest text-[#D98E04] font-semibold">
          Quienes nos respaldan
        </span>
        <h2 className="mt-3 text-3xl md:text-4xl font-black text-white">
          Patrocinadores y Aliados
        </h2>
      </div>

      {/* Fila 1 — Patrocinadores → izquierda */}
      <div className="mb-4">
        <p className="text-center text-xs uppercase tracking-widest text-white/30 mb-6">
          Patrocinadores
        </p>
        <CarruselFila items={patrocinadores} direccion="izquierda" />
      </div>

      {/* Separador */}
      <div className="my-8 max-w-7xl mx-auto px-6 border-t border-white/5" />

      {/* Fila 2 — Aliados → derecha */}
      <div>
        <p className="text-center text-xs uppercase tracking-widest text-white/30 mb-6">
          Aliados
        </p>
        <CarruselFila items={aliados} direccion="derecha" />
      </div>
    </section>
  );
}

export default Sponsors;