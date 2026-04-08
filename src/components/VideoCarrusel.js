"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const videos = [
  {
    id: "WedajBN3pNY", // reemplazar con ID real de YouTube
    title: "Scale 6G resumen",
  },
  {
    id: "DatQ0iVqJOE",
    title: "Scale 5G resumen",
  }
];

function VideoModal({ videoId, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm px-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="relative w-full max-w-4xl aspect-video"
        onClick={(e) => e.stopPropagation()}
      >
        <iframe
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
          title="YouTube video"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="w-full h-full rounded-xl"
        />
        <button
          onClick={onClose}
          className="absolute -top-10 right-0 text-white/70 hover:text-white text-sm uppercase tracking-widest transition"
        >
          ✕ Cerrar
        </button>
      </motion.div>
    </motion.div>
  );
}

function VideoCard({ video, onClick }) {
  return (
    <div
      onClick={onClick}
      className="relative group cursor-pointer rounded-xl overflow-hidden border border-white/10 hover:border-[#D98E04]/50 transition-all duration-300"
    >
      {/* Miniatura de YouTube */}
      <div className="relative aspect-video">
        <img
          src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
          alt={video.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-[#3B2E8C]/40 group-hover:bg-[#3B2E8C]/20 transition-all duration-300" />
        {/* Play button */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-14 h-14 rounded-full bg-[#D98E04] flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-black/30">
            <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>
      </div>
      {/* Título */}
      <div className="p-3 bg-[#0D0D0D]">
        <p className="text-sm text-white/80 font-medium line-clamp-1">{video.title}</p>
      </div>
    </div>
  );
}

function VideoCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedVideo, setSelectedVideo] = useState(null);

  const prev = () => setActiveIndex((i) => (i === 0 ? videos.length - 1 : i - 1));
  const next = () => setActiveIndex((i) => (i === videos.length - 1 ? 0 : i + 1));

  // Videos visibles en desktop (3 a la vez)
  const visibleVideos = [
    videos[activeIndex % videos.length],
    videos[(activeIndex + 1) % videos.length],
    videos[(activeIndex + 2) % videos.length],
  ];

  return (
    <section className="py-20 bg-[#0D0D0D]">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">

        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-xs uppercase tracking-widest text-[#D98E04] font-semibold">
            Revive la experiencia
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-black text-white">
            Videos del Summit
          </h2>
        </div>

        {/* Desktop: 3 videos */}
        <div className="hidden md:grid grid-cols-3 gap-6">
          {visibleVideos.map((video, i) => (
            <VideoCard key={i} video={video} onClick={() => setSelectedVideo(video)} />
          ))}
        </div>

        {/* Mobile: 1 video */}
        <div className="md:hidden">
          <VideoCard
            video={videos[activeIndex]}
            onClick={() => setSelectedVideo(videos[activeIndex])}
          />
        </div>

        {/* Flechas navegación */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <button
            onClick={prev}
            className="w-10 h-10 rounded-full border border-white/20 hover:border-[#D98E04] text-white/60 hover:text-[#D98E04] flex items-center justify-center transition-all duration-300"
          >
            ←
          </button>
          {/* Dots */}
          <div className="flex gap-2">
            {videos.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  i === activeIndex ? "bg-[#D98E04] w-6" : "bg-white/30"
                }`}
              />
            ))}
          </div>
          <button
            onClick={next}
            className="w-10 h-10 rounded-full border border-white/20 hover:border-[#D98E04] text-white/60 hover:text-[#D98E04] flex items-center justify-center transition-all duration-300"
          >
            →
          </button>
        </div>

      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedVideo && (
          <VideoModal
            videoId={selectedVideo.id}
            onClose={() => setSelectedVideo(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

export default VideoCarousel;