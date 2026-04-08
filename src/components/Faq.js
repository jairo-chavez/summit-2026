"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import faqData from "../data/faq.json";

function FAQItem({ item, isOpen, onClick }) {
  return (
    <div
      className={`border rounded-xl overflow-hidden transition-all duration-300 ${
        isOpen
          ? "border-[#D98E04]/50 bg-[#3B2E8C]/20"
          : "border-white/10 bg-white/5 hover:border-white/20"
      }`}
    >
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between px-6 py-5 text-left gap-4"
      >
        <span className="text-white font-medium text-sm md:text-base">
          {item.question}
        </span>
        <span
          className={`flex-shrink-0 w-6 h-6 rounded-full border flex items-center justify-center transition-all duration-300 ${
            isOpen
              ? "border-[#D98E04] text-[#D98E04] rotate-45"
              : "border-white/30 text-white/50"
          }`}
        >
          +
        </span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <p className="px-6 pb-5 text-sm md:text-base text-white/60 leading-relaxed">
              {item.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function FAQ() {
  const [openId, setOpenId] = useState(null);

  const toggle = (id) => setOpenId(openId === id ? null : id);

  return (
    <section className="py-20 bg-[bg-white/5]">
      <div className="max-w-3xl mx-auto px-6 lg:px-16">

        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-xs uppercase tracking-widest text-[#D98E04] font-semibold">
            Resolvemos tus dudas
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-black text-white">
            Preguntas Frecuentes
          </h2>
        </div>

        {/* Items */}
        <div className="flex flex-col gap-3">
          {faqData.map((item) => (
            <FAQItem
              key={item.id}
              item={item}
              isOpen={openId === item.id}
              onClick={() => toggle(item.id)}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

export default FAQ;