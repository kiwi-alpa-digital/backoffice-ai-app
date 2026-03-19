"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";

export function VideoDemoSection() {
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  // Replace with real YouTube/Vimeo embed URL when demo video is ready
  const VIDEO_URL = "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=0&mute=1&controls=0&rel=0";

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900" />
      <div className="absolute inset-0 bg-gradient-to-r from-blue-900/10 via-transparent to-teal-900/10" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block text-sm font-medium text-blue-400 mb-4 tracking-wider uppercase">
            Demo
          </span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-white">
            Mira cómo funciona en <span className="shimmer-text">2 minutos</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-md mx-auto">
            De factura subida a gestión con tu gestoría — sin complicaciones.
          </p>
        </motion.div>

        {/* Video container */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15, duration: 0.7 }}
          className="max-w-4xl mx-auto"
        >
          {/* Gradient border */}
          <div
            className="relative p-[1px] rounded-2xl overflow-hidden"
            style={{
              background: "linear-gradient(135deg, rgba(37,99,235,0.5), rgba(13,148,136,0.5), rgba(37,99,235,0.5))",
              backgroundSize: "200% 200%",
              animation: "gradientShift 6s ease infinite",
            }}
          >
            <div className="relative rounded-xl overflow-hidden bg-gray-950">
              {/* Video embed */}
              <div className="relative aspect-video w-full bg-gray-900">
                {playing ? (
                  <iframe
                    src={VIDEO_URL}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  /* Thumbnail placeholder */
                  <div className="w-full h-full flex flex-col items-center justify-center relative">
                    {/* Thumbnail bg */}
                    <div
                      className="absolute inset-0 bg-cover bg-center"
                      style={{
                        backgroundImage: "url('https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1280&q=80')",
                      }}
                    />
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gray-950/60" />

                    {/* Play button */}
                    <motion.button
                      onClick={() => setPlaying(true)}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="relative z-10 w-24 h-24 rounded-full bg-blue-600/90 hover:bg-blue-500 flex items-center justify-center shadow-2xl shadow-blue-600/40 transition-colors cursor-pointer"
                    >
                      <Play className="w-10 h-10 text-white ml-1" fill="white" />
                    </motion.button>

                    {/* Duration badge */}
                    <div className="absolute bottom-4 right-4 z-10">
                      <span className="px-3 py-1 bg-black/60 rounded-full text-white text-sm font-medium backdrop-blur-sm">
                        2:30
                      </span>
                    </div>

                    {/* Title overlay */}
                    <div className="absolute bottom-4 left-4 z-10 max-w-xs">
                      <p className="text-white font-semibold text-sm">Cómo funciona Fia</p>
                      <p className="text-gray-400 text-xs">Demo completa · 2 min</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Video controls bar */}
              {playing && (
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => setPlaying(false)}
                      className="text-white hover:text-blue-400 transition-colors cursor-pointer"
                    >
                      {playing ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                    </button>
                    <button
                      onClick={() => setMuted(!muted)}
                      className="text-white hover:text-blue-400 transition-colors cursor-pointer"
                    >
                      {muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                    </button>
                    <div className="flex-1 h-1 bg-white/20 rounded-full overflow-hidden">
                      <div className="h-full w-1/3 bg-blue-500 rounded-full" />
                    </div>
                    <span className="text-white text-xs">0:45 / 2:30</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>

        {/* Features list below video */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap justify-center gap-8 mt-10"
        >
          {[
            "Sube facturas desde el móvil",
            "IA extrae todos los datos",
            "Envío automático a gestoría",
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-2 text-gray-400 text-sm">
              <div className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center">
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path d="M2 5l2 2 4-4" stroke="#4ade80" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              {item}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
